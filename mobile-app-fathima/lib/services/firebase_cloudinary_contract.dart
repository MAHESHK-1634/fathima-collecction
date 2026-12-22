/// Future Backend Integration Contract: Firebase + Cloudinary
///
/// This UI-only prototype runs on local in-memory state seeded from [SeedData].
/// When connecting your backend later:
/// 1. Firebase Auth -> `signInWithEmailAndPassword` / Phone OTP
/// 2. Cloud Firestore Collections ->
///    - `products` (with `variants` subcollection or array)
///    - `categories`
///    - `orders` + `order_status_history`
///    - `returns`
///    - `customers`
///    - `coupons`
///    - `banners`
///    - `reviews`
///    - `staff` & `roles`
///    - `notifications` & `activity_logs`
///    - `settings/shipping`, `settings/business`
/// 3. Firebase Cloud Messaging (FCM) -> push alerts on new orders & returns
/// 4. Cloudinary -> unsigned/signed upload endpoint returning `secure_url` & `public_id`
class BackendIntegrationConfig {
  BackendIntegrationConfig._();

  static const bool isDemoMode = true;
  static const String firebaseProjectIdPlaceholder = 'fathima-ladis-collection-demo';
  static const String cloudinaryCloudNamePlaceholder = 'fathima-ladis-media';
  static const String cloudinaryUploadPresetPlaceholder = 'flc_boutique_unsigned';
}
