package com.exness.mt5;

import android.os.Build;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.CapConfig;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {

    @Override
    protected void load() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.R) {
            try {
                JSONObject plugins = new JSONObject();
                JSONObject systemBars = new JSONObject();
                systemBars.put("insetsHandling", "disable");
                plugins.put("SystemBars", systemBars);

                this.config = new CapConfig.Builder(this)
                    .setBackgroundColor("#0b0e11")
                    .setAndroidScheme("https")
                    .setInitialFocus(true)
                    .setResolveServiceWorkerRequests(false)
                    .setPluginsConfiguration(plugins)
                    .create();
            } catch (Exception ignored) {}
        }
        super.load();
    }
}
