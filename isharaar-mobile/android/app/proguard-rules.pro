# IsharaAR release rules. Libraries ship their own consumer rules; only app code lives here.

# Codegen TurboModule implementation (looked up by name from JS).
-keep class org.isharaar.keystore.** { *; }
-keep class com.reactnativegooglesignin.** { *; }
