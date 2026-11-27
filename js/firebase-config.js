// =========================================================================
// FIREBASE CONFIG MẶC ĐỊNH (dự án "hoc-vocab")
// -------------------------------------------------------------------------
// Trong ứng dụng web Firebase, config này được thiết kế để CÔNG KHAI ở phía
// client. Quyền truy cập dữ liệu được bảo vệ bằng Firestore Security Rules
// (xem README.md), KHÔNG phải bằng việc giấu apiKey.
//
// Người dùng vẫn có thể dán cấu hình riêng trong app (Account Modal) để ghi
// đè; cấu hình riêng được lưu ở localStorage.mochiielts_cloud_config_v1.
// =========================================================================
const DEFAULT_FIREBASE_CONFIG = {
    apiKey: 'AIzaSyB-gS3SM4t10K78tFxOMYEdWZw1ivB718g',
    authDomain: 'hoc-vocab.firebaseapp.com',
    projectId: 'hoc-vocab',
    storageBucket: 'hoc-vocab.firebasestorage.app',
    messagingSenderId: '670285567827',
    appId: '1:670285567827:web:c7550e0899037a6746f3a6',
    measurementId: 'G-MSJ5N203D4'
};

window.DEFAULT_FIREBASE_CONFIG = DEFAULT_FIREBASE_CONFIG;
