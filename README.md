# EventBookingApp - React Native App 📱

Ứng dụng di động **EventBookingApp** được xây dựng bằng **React Native** & **Expo**, cung cấp giao diện quản lý và khám phá sự kiện với các component được tùy biến linh hoạt và tái sử dụng cao.

---

## 📌 Tính năng chính

- **Splash & Onboarding Screen**: Màn hình giới thiệu hướng dẫn (slider onboarding) và chào mừng người dùng.
- **Authentication**: Giao diện Đăng nhập (**Login**), Đăng ký (**Sign Up**) và Xác thực OTP (**Verification**).
- **Hỗ trợ Icon & Hình ảnh tùy biến**:
  - Tích hợp bộ icon hình ảnh sắc nét trong `img/` (`Mail.png`, `Password.png`, `Hidden.png`, `super g.png`, `Group 18560.png` cho các nút mạng xã hội Google / Facebook, logo và onboarding).
- **Reusable UI Components**: Hệ thống UI Component tùy biến cao:
  - `Button`: Hỗ trợ nhiều kiểu dáng, kích thước, icon tiền tố/hậu tố và sự kiện.
  - `Input`: Ô nhập liệu kèm icon prefix/suffix tùy biến, toggle ẩn/hiện mật khẩu và nút clear text.
  - `Text`: Định dạng chữ đồng bộ font, kích cỡ, màu sắc.
  - `Space`: Khoảng cách layout linh hoạt.
  - `Header` & `Section`: Bố cục phân đoạn chuẩn.
- **Design System / Theme**: Bộ màu sắc nhất quán quản lý tại `src/constants/appColors.js`.

---

## 🛠️ Công nghệ sử dụng

- **React Native** (v0.88.1)
- **Expo SDK** (v58)
- **React** (v19.3.0)
- **JavaScript**

---

## 📂 Cấu trúc thư mục

```text
EventBookingApp/
├── assets/             # Tài nguyên ứng dụng mặc định (adaptive-icon, favicon, icon, splash-icon)
├── img/                # Hình ảnh minh họa & icon giao diện:
│   ├── logo_onboarding.png
│   ├── onboarding1.png, onboarding2.png, onboarding3.png
│   ├── Profile.png         # Icon Full Name input
│   ├── Mail_icon.png       # Icon Email input
│   ├── Password_icon.png   # Icon Password input
│   ├── Hidden_icon.png     # Icon ẩn mật khẩu
│   ├── Visibility_icon.png # Icon hiện mật khẩu
│   ├── logo_gg.png         # Icon đăng nhập Google
│   └── logo_fb.png         # Icon đăng nhập Facebook
├── src/
│   ├── components/     # Các Reusable Component (Button, Input, Text, Space, Header, Section,...)
│   ├── constants/      # Khai báo màu sắc, hằng số toàn cục (appColors.js,...)
│   └── screens/        # Các màn hình chính (Splash, Onboarding, Login, SignUp,...)
├── App.js              # Entry point ứng dụng
├── index.js            # Expo registerRootComponent
├── package.json        # Danh sách thư viện và scripts
└── README.md
```

---

## 🚀 Cài đặt & Khởi chạy

### 1. Yêu cầu môi trường
- Đã cài đặt [Node.js](https://nodejs.org/) 22.13+ (nhánh 22), 24.3+ (nhánh 24), hoặc 26+. Expo SDK 58 không hỗ trợ các nhánh Node.js lẻ.
- Đã cài đặt ứng dụng **Expo Go tương thích SDK 58** trên điện thoại (Android / iOS) hoặc máy ảo giả lập.
- Có tài khoản **Expo** để đăng nhập khi Expo Go yêu cầu. Đăng ký miễn phí tại [expo.dev/signup](https://expo.dev/signup).

### 2. Cài đặt dependencies
```bash
npm install
```

Trên PowerShell, nếu gặp lỗi `npm.ps1 cannot be loaded`, dùng `npm.cmd` và `npx.cmd` thay cho `npm` và `npx`:

```powershell
npm.cmd install
npm.cmd start -- --clear
```

### 3. Đăng nhập Expo CLI khi Expo Go yêu cầu
```bash
npx expo login
```
> Khi Expo Go yêu cầu đăng nhập (đặc biệt trên thiết bị iOS thật), đăng nhập Expo CLI và Expo Go bằng cùng một tài khoản.

### 4. Khởi chạy ứng dụng
```bash
npx expo start
```
hoặc
```bash
npm start
```

### 5. Tùy chọn chạy trực tiếp:
- **Android**: Nhấn `a` trong terminal hoặc chạy `npm run android`
- **iOS** *(yêu cầu macOS)*: Nhấn `i` trong terminal hoặc chạy `npm run ios`
- **Web**: Nhấn `w` trong terminal hoặc chạy `npm run web`
- **Thiết bị thật**: Quét mã QR trên terminal bằng ứng dụng **Expo Go** (đã đăng nhập cùng tài khoản).

Máy tính và điện thoại cần kết nối cùng mạng Wi-Fi. Nếu kết nối LAN không hoạt động, thử `npx expo start --tunnel`.

### 6. Kiểm tra sau khi nâng SDK

```bash
npx expo install --check
npx expo-doctor
```

Tham khảo [hướng dẫn nâng cấp Expo SDK](https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/) và [thay đổi của SDK 58](https://expo.dev/changelog/sdk-58).

---


