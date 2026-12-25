use std::sync::atomic::{AtomicU32, Ordering};

#[derive(Default)]
struct Taps(AtomicU32);

/// Counts taps in Rust and returns the new total.
#[tauri::command]
fn tap(taps: tauri::State<'_, Taps>) -> u32 {
    taps.0.fetch_add(1, Ordering::Relaxed) + 1
}

/// Describes the system the Rust code was compiled for, such as "ios (aarch64)".
#[tauri::command]
fn platform() -> String {
    format!("{} ({})", std::env::consts::OS, std::env::consts::ARCH)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .manage(Taps::default())
        .invoke_handler(tauri::generate_handler![tap, platform])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
