package id.urlearning.kids.preview;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.*;
import android.view.View;
import android.widget.FrameLayout;
import android.print.*;
import java.io.*;

public final class Reader extends Activity {
 private WebView web;
 private static final String ORIGIN="https://appassets.androidplatform.net/";
 @Override public void onCreate(Bundle state){
  super.onCreate(state);
  FrameLayout frame=new FrameLayout(this);
  web=new WebView(this);
  frame.addView(web);
  frame.setOnApplyWindowInsetsListener((view,insets)->{
   view.setPadding(insets.getSystemWindowInsetLeft(),insets.getSystemWindowInsetTop(),insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());
   return insets.consumeSystemWindowInsets();
  });
  setContentView(frame);
  WebSettings s=web.getSettings();
  s.setJavaScriptEnabled(true);
  s.setDomStorageEnabled(true);
  s.setAllowFileAccess(false);
  s.setAllowContentAccess(false);
  s.setBlockNetworkLoads(true);
  s.setMediaPlaybackRequiresUserGesture(false);
  web.setWebViewClient(new WebViewClient(){
   @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest request){return true;}
   @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest req){
    String path=req.getUrl().getPath();
    if(req.getUrl().toString().startsWith(ORIGIN)&&path!=null&&path.matches("/(kids[.]html|js/[a-z-]+[.]js|audio/kids/[a-z0-9-]+[.]mp3)")){
     boolean mp3=path.endsWith(".mp3");
     try{return new WebResourceResponse(mp3?"audio/mpeg":path.endsWith(".js")?"application/javascript":"text/html",mp3?null:"UTF-8",getAssets().open(path.substring(1)));}
     catch(IOException ignored){}
    }
    return new WebResourceResponse("text/plain","UTF-8",new ByteArrayInputStream(new byte[0]));
   }
  });
  web.setWebChromeClient(new WebChromeClient(){
   @Override public boolean onJsConfirm(WebView v,String url,String msg,JsResult result){
    new android.app.AlertDialog.Builder(Reader.this).setMessage(msg).setPositiveButton("Ya",(d,i)->result.confirm()).setNegativeButton("Batal",(d,i)->result.cancel()).setOnCancelListener(d->result.cancel()).show();
    return true;
   }
   @Override public boolean onJsAlert(WebView v,String url,String msg,JsResult result){
    if(!"print-sheet".equals(msg))return false;
    result.confirm();
    PrintManager pm=(PrintManager)getSystemService(PRINT_SERVICE);
    if(pm!=null)pm.print("Kelas Buddy",web.createPrintDocumentAdapter("Kelas Buddy"),null);
    return true;
   }
  });
  web.loadUrl(ORIGIN+"kids.html");
 }
 @Override public void onPause(){web.onPause();super.onPause();}
 @Override public void onResume(){super.onResume();web.onResume();}
 @Override public void onDestroy(){web.destroy();super.onDestroy();}
}
