plugins {
    id("com.android.application")
}
android {
    namespace = "com.kidsfunworld"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.kidsfunworld"
        minSdk = 33
        targetSdk = 35
        versionCode = 6
        versionName = "0.6"
    }
    buildTypes {
        release {
            isMinifyEnabled = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
