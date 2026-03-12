function addReminder() {
  fetch("http://localhost:3000/add", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      text: text.value,
      time: time.value
    })
  });
}

setInterval(async () => {
  const res = await fetch("http://localhost:3000/all");
  const data = await res.json();
  const now = new Date().toISOString().slice(0,16);

  data.forEach(r => {
    if (r.time === now) {
      alert("⏰ Reminder: " + r.text);
    }
  });
}, 60000);

