
async function checkLogin() {
  const user = JSON.parse(localStorage.getItem("user"));

  
  if (!user) {
    window.location.replace("/login");
    return;
  }

  
  if (user.vaitro !== "admin") {
    window.location.replace("/login");
    return;
  }

  
  const welcomeEl = document.getElementById("welcomeUser");
  if (welcomeEl) {
    welcomeEl.textContent = `Xin chào, ${user.hoten ?? user.tendangnhap}`;
  }

  
  const logoutBtn = document.getElementById("logoutBtn");
  const logoutBtn2 = document.getElementById("logoutBtn2");

  logoutBtn && logoutBtn.addEventListener("click", logout);
  logoutBtn2 && logoutBtn2.addEventListener("click", logout);

  
  await loadStats("day");
  await loadChart("day");

  
  const timeRangeEl = document.getElementById("timeRange");
  if (timeRangeEl) {
    timeRangeEl.addEventListener("change", e => {
      const type = e.target.value; 
      loadChart(type);
      loadStats(type);
    });
  }
}

async function logout() {
  try {
    await fetch("/api/auth/logout", { method: "POST" });
  } catch (e) {
    
  }
  localStorage.removeItem("user");
  window.location.replace("/login");
}


checkLogin();


let chart = null;


async function loadStats(type = "day") {
  const res = await fetch(`/api/admin/stats?type=${type}`);
  const s = await res.json();

  
  document.getElementById("todayRevenue").textContent =
    `₫${(s.todayRevenue ?? 0).toLocaleString("vi-VN")}`;

  
  document.getElementById("newOrders").textContent = s.newOrders ?? 0;

  
  document.getElementById("newCustomers").textContent = s.newCustomers ?? 0;

  
  document.getElementById("totalProducts").textContent = s.totalProducts ?? 0;
}


async function loadChart(type) {
  const res = await fetch(`/api/admin/chart?type=${type}`);
  const d = await res.json();

  const canvas = document.getElementById("revenueChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  const gradient = ctx.createLinearGradient(0, 0, 0, 300);
  gradient.addColorStop(0, "rgba(200, 16, 46, 0.3)");
  gradient.addColorStop(1, "rgba(200, 16, 46, 0)");

  
  if (chart) {
    chart.destroy();
  }

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: d.labels,
      datasets: [
        {
          label: "Doanh thu",
          data: d.values,
          fill: true,
          backgroundColor: gradient,
          borderColor: "#c8102e",
          tension: 0.4,
          pointRadius: 3,
          pointBackgroundColor: "#c8102e"
        }
      ]
    },
    options: {
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: "#f1f1f1" }
        },
        x: {
          grid: { display: false }
        }
      }
    }
  });
}
