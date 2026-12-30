package org.isharaar.app

import android.app.Application
import android.content.res.Configuration
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative
import expo.modules.ApplicationLifecycleDispatcher
import expo.modules.ExpoReactHostFactory
import org.isharaar.books.IsharaBooksPackage
import org.isharaar.focus.IsharaFocusPackage
import org.isharaar.keystore.IsharaSecurePackage

class MainApplication : Application(), ReactApplication {

  override val reactHost: ReactHost by lazy {
    ExpoReactHostFactory.getDefaultReactHost(
      context = applicationContext,
      packageList =
        PackageList(this).packages.apply {
          // App-local TurboModule (Keystore key vault, PIN hashing, device probe).
          add(IsharaSecurePackage())
          // App-local TurboModule for the Books reader (document picker, PDF render, page OCR).
          add(IsharaBooksPackage())
          // App-local TurboModule for study time (app pinning, screen and call state, grown-up check).
          add(IsharaFocusPackage())
        },
    )
  }

  override fun onCreate() {
    super.onCreate()
    loadReactNative(this)
    ApplicationLifecycleDispatcher.onApplicationCreate(this)
  }

  override fun onConfigurationChanged(newConfig: Configuration) {
    super.onConfigurationChanged(newConfig)
    ApplicationLifecycleDispatcher.onConfigurationChanged(this, newConfig)
  }
}
