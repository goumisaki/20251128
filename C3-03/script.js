const btn = document.querySelector("#flow-button-js");
btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    btn.computedStyleMap.backgroundPosition = `${x}%0`;
});

btn.addEvwntListener("mouseleave", () => {
    btn.computedStyleMap.backgroundPosition = "0% 0";
});
