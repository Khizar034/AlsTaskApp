package com.alsharqi.logitasks

import android.content.Intent
import android.os.Bundle
import android.os.Handler
import androidx.appcompat.app.AppCompatActivity

class SplashActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Set the content view to the splash layout (optional, if you have a layout)
        // setContentView(R.layout.activity_splash) // Uncomment if you have a layout

        // Use Handler to delay the transition to the main activity
        Handler().postDelayed({
            // Start the main activity
            val intent = Intent(this, MainActivity::class.java)
            startActivity(intent)
            finish() // Close the splash activity so the user can't go back to it
        }, 3000) // Set the duration for the splash screen (3000ms = 3 seconds)
    }
}