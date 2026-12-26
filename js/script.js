/* ============================================
   河南交通附属中学 全站脚本
   功能：横幅轮播、返回顶部、留言表单提示
   ============================================ */

(function () {
	"use strict";

	/* ---------- 横幅轮播 ---------- */
	var banner = document.querySelector(".banner");

	if (banner) {
		var slides = banner.querySelectorAll(".banner-slide");
		var indicators = banner.querySelectorAll(".banner-indicators button");
		var currentIndex = 0;
		var timer = null;
		var INTERVAL = 3000; // 自动切换间隔，单位毫秒（不少于 2 秒）

		function showSlide(index) {
			slides[currentIndex].classList.remove("current");
			if (indicators[currentIndex]) {
				indicators[currentIndex].classList.remove("active");
			}
			currentIndex = index;
			slides[currentIndex].classList.add("current");
			if (indicators[currentIndex]) {
				indicators[currentIndex].classList.add("active");
			}
		}

		function nextSlide() {
			showSlide((currentIndex + 1) % slides.length);
		}

		function startAuto() {
			timer = setInterval(nextSlide, INTERVAL);
		}

		function stopAuto() {
			clearInterval(timer);
		}

		// 点击指示器切换到对应横幅
		indicators.forEach(function (btn, index) {
			btn.addEventListener("click", function () {
				stopAuto();
				showSlide(index);
				startAuto();
			});
		});

		// 鼠标悬停时暂停自动轮播
		banner.addEventListener("mouseenter", stopAuto);
		banner.addEventListener("mouseleave", startAuto);

		if (slides.length > 0) {
			showSlide(0);
			startAuto();
		}
	}

	/* ---------- 返回顶部 ---------- */
	var backTop = document.querySelector(".back-top");

	if (backTop) {
		window.addEventListener("scroll", function () {
			if (window.scrollY > 300) {
				backTop.classList.add("show");
			} else {
				backTop.classList.remove("show");
			}
		});

		backTop.addEventListener("click", function () {
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		});
	}

	/* ---------- 留言表单提交提示 ---------- */
	var messageForm = document.getElementById("messageForm");

	if (messageForm) {
		var tip = document.getElementById("formTip");

		messageForm.addEventListener("submit", function (event) {
			event.preventDefault();
			var name = document.getElementById("visitorName").value.trim();
			var message = document.getElementById("visitorMessage").value.trim();

			if (name === "" || message === "") {
				tip.textContent = "请填写姓名和留言内容后再提交。";
				return;
			}
			tip.textContent = "感谢您的留言，" + name + "！我们已收到您的信息。";
			messageForm.reset();
		});
	}
})();
