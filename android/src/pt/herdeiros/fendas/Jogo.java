package pt.herdeiros.fendas;

import android.app.Activity;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

/**
 * O jogo inteiro vai dentro da aplicação (assets/site). Esta classe só abre uma página e entrega-lhe os ficheiros.
 * O endereço é um que o Google reserva para isto: nunca se liga à internet, e a aplicação nem tem permissão para isso.
 */
public class Jogo extends Activity {
  /* Não mudar: é a este endereço que os jogos guardados pertencem. */
  static final String CASA = "appassets.androidplatform.net", INICIO = "https://" + CASA + "/site/index.html";
  static final String GUARDA = "try{if(typeof estado!=='undefined'&&estado!=='capa'&&J&&!DOIS)guardaSe()}catch(e){}";
  /* Andar para trás: fecha o cartão da pausa, ou faz pausa. No ecrã inicial, sai. */
  static final String TRAS = "(function(){try{if(typeof estado==='undefined'||estado==='capa'&&document.getElementById('fundo').hidden)return 1;"
      + "document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));return 0}catch(e){return 1}})()";
  private WebView pagina;

  @Override protected void onCreate(Bundle antes) {
    super.onCreate(antes);
    requestWindowFeature(Window.FEATURE_NO_TITLE);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    if (Build.VERSION.SDK_INT >= 28) {
      try { /* usar também o lado da câmara; o campo não existe no android.jar com que se constrói */
        WindowManager.LayoutParams p = getWindow().getAttributes();
        WindowManager.LayoutParams.class.getField("layoutInDisplayCutoutMode").setInt(p, 1);
        getWindow().setAttributes(p);
      } catch (Exception x) { /* fica com a margem */ }
    }
    abre();
  }

  private void abre() {
    pagina = new WebView(this);
    pagina.setBackgroundColor(0xff1c1320);
    pagina.setOverScrollMode(View.OVER_SCROLL_NEVER);
    pagina.setVerticalScrollBarEnabled(false);
    pagina.setHorizontalScrollBarEnabled(false);
    WebSettings s = pagina.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    s.setTextZoom(100);
    s.setSupportZoom(false);
    pagina.setWebViewClient(new Ficheiros());
    setContentView(pagina);
    tudo();
    pagina.loadUrl(INICIO);
  }

  private void tudo() {
    getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }

  @Override public void onWindowFocusChanged(boolean tem) { super.onWindowFocusChanged(tem); if (tem) tudo(); }
  @Override protected void onPause() { if (pagina != null) { pagina.evaluateJavascript(GUARDA, null); pagina.onPause(); } super.onPause(); }
  @Override protected void onResume() { super.onResume(); if (pagina != null) pagina.onResume(); }
  @Override protected void onDestroy() { if (pagina != null) { pagina.destroy(); pagina = null; } super.onDestroy(); }

  @Override public void onBackPressed() {
    if (pagina == null) { moveTaskToBack(true); return; }
    pagina.evaluateJavascript(TRAS, new ValueCallback<String>() {
      @Override public void onReceiveValue(String v) { if (!"0".equals(v)) moveTaskToBack(true); }
    });
  }

  private class Ficheiros extends WebViewClient {
    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest q) {
      Uri u = q.getUrl();
      if (!CASA.equals(u.getHost())) return nada();
      String p = u.getPath();
      if (p == null || !p.startsWith("/site/") || p.contains("..")) return nada();
      try {
        InputStream f = getAssets().open(p.substring(1));
        String t = tipo(p), letras = t.startsWith("text/") || t.equals("application/json") ? "utf-8" : null;
        Map<String, String> c = new HashMap<String, String>();
        c.put("Cache-Control", "no-cache");
        return new WebResourceResponse(t, letras, 200, "OK", c, f);
      } catch (IOException x) { return nada(); }
    }
    @Override public boolean shouldOverrideUrlLoading(WebView v, String u) { return !u.startsWith("https://" + CASA + "/site/"); }
    /* Se o Android fechar a página por falta de memória, abre-se outra vez: o jogo está guardado. (Android 8 ou mais novo; por isso sem @Override) */
    public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
      if (v == pagina) { pagina = null; v.destroy(); if (!isFinishing()) abre(); }
      return true;
    }
  }

  private static WebResourceResponse nada() {
    return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", new HashMap<String, String>(), new ByteArrayInputStream(new byte[0]));
  }

  static String tipo(String p) {
    if (p.endsWith(".html")) return "text/html";
    if (p.endsWith(".js")) return "text/javascript";
    if (p.endsWith(".css")) return "text/css";
    if (p.endsWith(".json")) return "application/json";
    if (p.endsWith(".mp3")) return "audio/mpeg";
    if (p.endsWith(".woff2")) return "font/woff2";
    return "application/octet-stream";
  }
}
