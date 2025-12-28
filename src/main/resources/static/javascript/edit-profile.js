
document.addEventListener("DOMContentLoaded", async () => {
  
  const userJson = localStorage.getItem("user");
  if (!userJson) {
    return location.replace("/login");
  }
  const user = JSON.parse(userJson);

  
  const fullName = document.getElementById("fullName");
  const gender = document.getElementById("gender");
  const dob = document.getElementById("dob");
  const phone = document.getElementById("phone");
  const cccd = document.getElementById("cccd");      
  const email = document.getElementById("email");
  const btnSaveProfile = document.getElementById("btnSaveProfile");

  const alertBoxProfile = document.getElementById("alertBoxProfile");
  const alertIconProfile = document.getElementById("alertIconProfile");
  const alertMessageProfile = document.getElementById("alertMessageProfile");
  const alertConfirmProfile = document.getElementById("alertConfirmProfile");

  
  let originalProfile = null;

  function showAlert(msg, ok = false) {
    alertMessageProfile.textContent = msg;
    alertIconProfile.textContent = ok ? "✔" : "✖";
    alertIconProfile.style.color = ok ? "green" : "red";
    alertBoxProfile.classList.add("show");
  }

  alertConfirmProfile.onclick = () => {
    alertBoxProfile.classList.remove("show");
  };

  
  try {
    const res = await fetch(`/api/profile/${user.id}`);
    if (!res.ok) {
      showAlert("Không tải được thông tin!");
      return;
    }

    const p = await res.json();
    originalProfile = p;

    fullName.value = p.hoten || "";
    gender.value = p.gioitinh || "";
    dob.value = p.ngaysinh ? p.ngaysinh.substring(0, 10) : "";
    phone.value = p.sodienthoai || "";
    email.value = p.email || "";
    cccd.value = p.cccd != null ? p.cccd : "";   
  } catch (e) {
    showAlert("Không thể kết nối server!");
    return;
  }

  
  btnSaveProfile.onclick = async () => {
    const hotenNew       = fullName.value.trim();
    const emailNew       = email.value.trim();
    const gioitinhNew    = gender.value;
    const ngaysinhNew    = dob.value;
    const sodienthoaiNew = phone.value.trim();
    const cccdNew        = cccd.value.trim();

    if (!hotenNew || !emailNew) {
      showAlert("Họ tên và email không được để trống!");
      return;
    }
    if(cccdNew && isNaN(cccdNew)) {
      showAlert("CCCD phải là số!");
      return;
    }
    if(cccdNew && cccdNew.length !== 12) {
      showAlert("CCCD phải đủ 12 chữ số!");
      return;
    }
    if(sodienthoaiNew && isNaN(sodienthoaiNew)) {
      showAlert("Số điện thoại phải là số!");
      return;
    }
    if(sodienthoaiNew && sodienthoaiNew.length !== 10) {
      showAlert("Số điện thoại phải đủ 10 chữ số!");
      return;
    }
    const ngaysinhDate = dob.value ? new Date(dob.value) : null;
    if (dob.value && !isOlderThan18Years(ngaysinhDate)) {
      showAlert("Nhân viên phải từ 18 tuổi trở lên và không vượt quá ngày hiện tại!");
      return;
    }
    function isOlderThan18Years(birthDateStaff){
      const today = new Date();
      const birthDate18 = new Date(
        birthDateStaff.getFullYear() + 18,
        birthDateStaff.getMonth(),
        birthDateStaff.getDate()
      );
      return today >= birthDate18;

    }
    
    const dto = {};

    
    if (!originalProfile || hotenNew !== (originalProfile.hoten || "")) {
      dto.hoten = hotenNew;
    }
    if (!originalProfile || emailNew !== (originalProfile.email || "")) {
      dto.email = emailNew;
    }
    if (!originalProfile || gioitinhNew !== (originalProfile.gioitinh || "")) {
      dto.gioitinh = gioitinhNew || null;
    }

    const origDob = originalProfile && originalProfile.ngaysinh
      ? originalProfile.ngaysinh.substring(0, 10)
      : "";
    if (!originalProfile || ngaysinhNew !== origDob) {
      dto.ngaysinh = ngaysinhNew || null;
    }

    if (!originalProfile || sodienthoaiNew !== (originalProfile.sodienthoai || "")) {
      dto.sodienthoai = sodienthoaiNew;
    }

    
    const origCccdStr = originalProfile && originalProfile.cccd != null
      ? String(originalProfile.cccd)
      : "";
    if (!originalProfile || cccdNew !== origCccdStr) {
      dto.cccd = cccdNew || null;
    }

    
    if (Object.keys(dto).length === 0) {
      showAlert("Bạn chưa thay đổi thông tin nào!");
      return;
    }

    try {
      const res = await fetch(`/api/profile/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dto),
      });

      let data = null;
      try {
        data = await res.json();
      } catch (_) {}

      if (!res.ok) {
        showAlert((data && data.message) || "Cập nhật thất bại!");
        return;
      }

      
      user.hoten = hotenNew;
      user.email = emailNew;
      localStorage.setItem("user", JSON.stringify(user));

      
      if (!originalProfile) originalProfile = {};
      originalProfile.hoten       = hotenNew;
      originalProfile.email       = emailNew;
      originalProfile.gioitinh    = gioitinhNew;
      originalProfile.ngaysinh    = ngaysinhNew || null;
      originalProfile.sodienthoai = sodienthoaiNew;
      originalProfile.cccd        = cccdNew || null;   

      showAlert("Cập nhật thông tin thành công!", true);
    } catch (e) {
      showAlert("Không thể kết nối server!");
    }
  };
});
