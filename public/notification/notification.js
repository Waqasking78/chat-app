// notification.js

const colors = {
  success: "bg-green-500",
  error: "bg-red-500",
  neutral: "bg-white/10"
}

function createNotification({
  title = "Notification",
  message = "",
  icon = "ri-send-plane-2-line",
  duration = 5000,
  meta = null,
  url = "#",
}) {
  const el = document.createElement("div");

  el.className = "fixed top-6 right-6 z-[100] w-full max-w-sm animate-slideIn";

  el.innerHTML = `
    <div class="relative overflow-hidden bg-[#0f0f0f] border border-white/10 rounded-xl shadow-2xl backdrop-blur-md">

      <div class="p-4 flex items-start gap-4">

        <div class="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white">
          <i class="${icon} text-lg"></i>
        </div>

        <div class="flex-1">

          <div class="flex items-center justify-between mb-1">
            <h3 class="text-white font-semibold text-sm">${title}</h3>

            <button class="close text-white/60 hover:text-white">×</button>
          </div>

          <p class="text-white/60 text-xs mb-3">${message}</p>

          ${url !== "#" ? `<a href="${url}" class="text-[10px] uppercase tracking-widest text-white/40 bg-white/5 px-2 py-1 rounded w-fit">See Now</a>` : ""}

        </div>

      </div>

    </div>
  `;

  document.body.appendChild(el);

  el.querySelector(".close").onclick = () => el.remove();

  setTimeout(() => el.remove(), duration);
}

/* 
  IMPORTANT:
  instead of window, we EXPORT it into a controlled object
*/
const NotificationService = {
  show: createNotification,
};

export default NotificationService;