// Before/After 交互式对比滑块控制逻辑
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("compareSlider");
  const beforeLayer = document.getElementById("beforeLayer");
  const divider = document.getElementById("compareDivider");

  if (!slider || !beforeLayer || !divider) return;

  const updateComparison = (value) => {
    const clamped = Math.max(0, Math.min(100, Number(value)));
    beforeLayer.style.width = `${clamped}%`;
    divider.style.left = `${clamped}%`;
  };

  slider.addEventListener("input", (event) => {
    updateComparison(event.target.value);
  });

  // 初始化默认位置为 50%
  updateComparison(slider.value);
});
