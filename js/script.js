  let selectedTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

      const timezoneElement = document.getElementById("timezone");
      const timezoneSelect = document.getElementById("timezoneSelect");

      timezoneSelect.value = selectedTimezone;

      timezoneSelect.addEventListener("change", () => {
        selectedTimezone = timezoneSelect.value;
        timezoneElement.textContent = selectedTimezone;
      });

      function updateClock() {
        const now = new Date();

        const formatter = new Intl.DateTimeFormat("en-US", {
          timeZone: selectedTimezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(now);
        document.getElementById("clock").textContent = formatter;
      }

      timezoneElement.textContent = selectedTimezone;

      setInterval(updateClock, 1000);
      updateClock();