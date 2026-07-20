use hmac::{Hmac, Mac};
use sha2::Sha256;
use base64::{Engine as _, engine::general_purpose::STANDARD as BASE64};
use chrono::{DateTime, Utc, FixedOffset};
use serde::{Deserialize, Serialize};

type HmacSha256 = Hmac<Sha256>;

#[derive(Debug, Serialize, Deserialize)]
pub struct SignatureResult {
    pub clean_post_data: String,
    pub xtimestamp: String,
    pub xsign: String,
    pub signature: String,
}

#[tauri::command]
pub fn generate_signature(auth_key: String, post_data: String) -> Result<SignatureResult, String> {
    // Parse and clean the post data JSON
    let parsed_json: serde_json::Value = serde_json::from_str(&post_data)
        .map_err(|e| format!("Invalid JSON in postData: {}", e))?;
    
    let clean_post_data = serde_json::to_string(&parsed_json)
        .map_err(|e| format!("Failed to serialize JSON: {}", e))?;

    // Generate timestamp with +07:00 timezone (Bangkok/Hanoi timezone)
    let now_utc = Utc::now();
    let offset = FixedOffset::east_opt(7 * 3600).unwrap(); // UTC+7
    let local_time: DateTime<FixedOffset> = now_utc.with_timezone(&offset);
    
    // Format: [YYYY-MM-DD]THH:mm:ss[+07:00]
    let date_part = local_time.format("%Y-%m-%d").to_string();
    let time_part = local_time.format("%H:%M:%S").to_string();
    let xtimestamp = format!("[{}]T{}[+07:00]", date_part, time_part);

    // Create the sign string: cleanPostData|xtimestamp
    let xsign = format!("{}|{}", clean_post_data, xtimestamp);

    // Generate HMAC-SHA256 signature
    let mut mac = HmacSha256::new_from_slice(auth_key.as_bytes())
        .map_err(|_| "Invalid key length".to_string())?;
    mac.update(xsign.as_bytes());
    let result = mac.finalize();
    let signature = BASE64.encode(result.into_bytes());

    Ok(SignatureResult {
        clean_post_data,
        xtimestamp,
        xsign,
        signature,
    })
}
