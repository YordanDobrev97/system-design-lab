const statusElement = document.getElementById("status");
const uptimeElement = document.getElementById("uptime");
const instanceElement = document.getElementById("instance-id");
const latencyElement = document.getElementById("latency");
const responseElement = document.getElementById("response");
const healthButton = document.getElementById("health-check");

async function checkHealth() {
    healthButton.disabled = true;

    const start = performance.now();

    try {
        const response = await fetch("./api/health", {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        const latency = performance.now() - start;

        statusElement.textContent = data.status;
        statusElement.className = "healthy";

        uptimeElement.textContent = `${data.uptime.toFixed(2)}s`;
        instanceElement.textContent = data.instanceId;
        latencyElement.textContent = `${latency.toFixed(2)} ms`;

        responseElement.textContent = JSON.stringify(data, null, 2);
    } catch (error) {
        statusElement.textContent = "OFFLINE";
        statusElement.className = "unhealthy";

        uptimeElement.textContent = "-";
        instanceElement.textContent = "-";
        latencyElement.textContent = "-";

        responseElement.textContent = error.message;
    } finally {
        healthButton.disabled = false;
    }
}

healthButton.addEventListener("click", checkHealth);

checkHealth();