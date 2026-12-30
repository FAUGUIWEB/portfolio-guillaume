const modal =
      document.getElementById(
        "videoModal"
      );

    const player =
      document.getElementById(
        "youtubePlayer"
      );

    function openVideo(videoId) {

      player.src =
        `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;

      modal.classList.add(
        "open"
      );

      document.body.style.overflow =
        "hidden";
    }

    let heroShowreelSoundOn = false;

    function updateHeroShowreelSoundButton() {
      const button = document.getElementById("heroShowreelSoundButton");
      if (!button) return;
      const label = button.querySelector(".showreel-hot-text");
      const icon = button.querySelector(".showreel-hot-arrow");
      if (label) label.textContent = heroShowreelSoundOn ? "COUPER LE SON" : "ACTIVER LE SON";
      if (icon) {
        icon.innerHTML = heroShowreelSoundOn
          ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4"/><path d="M16 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>'
          : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4"/><path d="m16 9 5 6"/><path d="m21 9-5 6"/></svg>';
      }
      button.setAttribute("aria-label", heroShowreelSoundOn ? "Couper le son du showreel" : "Activer le son du showreel");
      button.setAttribute("aria-pressed", String(heroShowreelSoundOn));
    }

    function toggleHeroShowreelSound() {
      const button = document.getElementById("heroShowreelSoundButton");
      const frame = document.getElementById("heroShowreelPlayer");
      if (!button || !frame) return;

      heroShowreelSoundOn = !heroShowreelSoundOn;
      const mute = heroShowreelSoundOn ? 0 : 1;
      frame.src = "https://www.youtube.com/embed/x0r-CVLymMw?autoplay=1&mute=" + mute +
        "&loop=1&playlist=x0r-CVLymMw&controls=0&modestbranding=1&rel=0&playsinline=1";
      updateHeroShowreelSoundButton();
    }

    // Pause and mute the inline Showreel when it is mostly outside the viewport.
    const heroShowreelFrame = document.getElementById("heroShowreelPlayer");
    let heroShowreelInView = true;
    let heroShowreelPausedByVisibility = false;

    function setHeroShowreelPlayback(shouldPlay) {
      if (!heroShowreelFrame) return;
      if (!shouldPlay) {
        if (heroShowreelPausedByVisibility) return;
        heroShowreelPausedByVisibility = true;
        heroShowreelSoundOn = false;
        heroShowreelFrame.src = "https://www.youtube.com/embed/x0r-CVLymMw?autoplay=0&mute=1&loop=1&playlist=x0r-CVLymMw&controls=0&modestbranding=1&rel=0&playsinline=1";
        updateHeroShowreelSoundButton();
        return;
      }
      if (!heroShowreelPausedByVisibility) return;
      heroShowreelPausedByVisibility = false;
      heroShowreelSoundOn = false;
      heroShowreelFrame.src = "https://www.youtube.com/embed/x0r-CVLymMw?autoplay=1&mute=1&loop=1&playlist=x0r-CVLymMw&controls=0&modestbranding=1&rel=0&playsinline=1";
      updateHeroShowreelSoundButton();
    }

    if (heroShowreelFrame && "IntersectionObserver" in window) {
      const heroShowreelObserver = new IntersectionObserver((entries) => {
        const entry = entries[0];
        heroShowreelInView = Boolean(entry && entry.isIntersecting && entry.intersectionRatio >= 0.2);
        setHeroShowreelPlayback(heroShowreelInView && !document.hidden);
      }, { threshold: [0, 0.2] });
      heroShowreelObserver.observe(heroShowreelFrame.closest(".hero-showreel") || heroShowreelFrame);
      document.addEventListener("visibilitychange", () => {
        setHeroShowreelPlayback(heroShowreelInView && !document.hidden);
      });
    }

    function closeVideo(event) {

      if (
        event &&
        event.target !== modal
      ) {
        return;
      }

      modal.classList.remove(
        "open"
      );

      player.src = "";

      document.body.style.overflow = "";
    }

    document.addEventListener(
      "keydown",
      function(event) {

        if (
          event.key === "Escape"
        ) {
          closeVideo();
        }

      }
    );

    function scrollToNewDrop() {

      const target =
        document.getElementById(
          "new-drop"
        );

      if (!target) {
        return;
      }

      const header =
        document.querySelector(
          ".header-glass"
        );

      const headerHeight =
        header
          ? header.getBoundingClientRect().height
          : 60;

      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY;

      window.scrollTo({
        top:
          targetPosition -
          headerHeight -
          35,
        behavior:
          "smooth"
      });
    }

    const projects =
      document.querySelectorAll(
        ".project"
      );

    const observer =
      new IntersectionObserver(

        function(entries) {

          entries.forEach(
            function(entry) {

              if (
                entry.isIntersecting
              ) {

                entry.target.classList.add(
                  "visible"
                );

                observer.unobserve(
                  entry.target
                );
              }

            }
          );

        },

        {
          threshold: 0.12
        }

      );

    projects.forEach(
      function(project) {

        observer.observe(
          project
        );

      }
    );

    const siteHeader =
      document.querySelector(
        ".site-header"
      );

    function updateHeader() {

      siteHeader.classList.toggle(
        "scrolled",
        window.scrollY > 40
      );

    }

    window.addEventListener(
      "scroll",
      updateHeader,
      {
        passive: true
      }
    );

    updateHeader();

    const heroParallaxArea =
      document.getElementById(
        "home"
      );

    const heroTitleStage =
      document.getElementById(
        "heroTitleStage"
      );

    const heroCassetteLayer =
      document.getElementById(
        "heroCassetteLayer"
      );

    const canUseMainHeroParallax =
      window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      );

    if (
      heroParallaxArea &&
      heroTitleStage &&
      heroCassetteLayer &&
      canUseMainHeroParallax.matches
    ) {

      heroParallaxArea.addEventListener(
        "mousemove",
        function(event) {

          const rect =
            heroParallaxArea
              .getBoundingClientRect();

          const nx =
            (
              (event.clientX - rect.left) /
              rect.width
            ) - .5;

          const ny =
            (
              (event.clientY - rect.top) /
              rect.height
            ) - .5;

          heroTitleStage.style.setProperty(
            "--hero-text-x",
            `${nx * 12}px`
          );

          heroTitleStage.style.setProperty(
            "--hero-text-y",
            `${ny * 7}px`
          );

          heroCassetteLayer.style.setProperty(
            "--cassette-x",
            `${nx * 72}px`
          );

          heroCassetteLayer.style.setProperty(
            "--cassette-y",
            `${ny * 40}px`
          );

          heroCassetteLayer.style.setProperty(
            "--cassette-ry",
            `${nx * 11}deg`
          );

          heroCassetteLayer.style.setProperty(
            "--cassette-rx",
            `${ny * -8}deg`
          );
        }
      );

      heroParallaxArea.addEventListener(
        "mouseleave",
        function() {

          heroTitleStage.style.setProperty(
            "--hero-text-x",
            "0px"
          );

          heroTitleStage.style.setProperty(
            "--hero-text-y",
            "0px"
          );

          heroCassetteLayer.style.setProperty(
            "--cassette-x",
            "0px"
          );

          heroCassetteLayer.style.setProperty(
            "--cassette-y",
            "0px"
          );

          heroCassetteLayer.style.setProperty(
            "--cassette-ry",
            "0deg"
          );

          heroCassetteLayer.style.setProperty(
            "--cassette-rx",
            "0deg"
          );
        }
      );
    }

    const heroShowreelTilt =
      document.getElementById(
        "heroShowreelTilt"
      );

    const heroShowreelArea =
      document.querySelector(
        ".hero-showreel"
      );

    const canUseHeroParallax =
      window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      );

    if (
      heroShowreelTilt &&
      heroShowreelArea &&
      canUseHeroParallax.matches
    ) {

      heroShowreelArea.addEventListener(
        "mousemove",
        function(event) {

          const rect =
            heroShowreelArea.getBoundingClientRect();

          const x =
            (event.clientX - rect.left) /
            rect.width;

          const y =
            (event.clientY - rect.top) /
            rect.height;

          const rotateY =
            -7 + ((x - .5) * 3.2);

          const rotateX =
            1.5 - ((y - .5) * 2.4);

          heroShowreelTilt.style.setProperty(
            "--hero-ry",
            `${rotateY}deg`
          );

          heroShowreelTilt.style.setProperty(
            "--hero-rx",
            `${rotateX}deg`
          );
        }
      );

      heroShowreelArea.addEventListener(
        "mouseleave",
        function() {

          heroShowreelTilt.style.setProperty(
            "--hero-ry",
            "-8deg"
          );

          heroShowreelTilt.style.setProperty(
            "--hero-rx",
            "2deg"
          );
        }
      );
    }

    const heroSection =
      document.getElementById(
        "home"
      );

    const floatingShowreel =
      document.getElementById(
        "floatingShowreel"
      );

    if (heroSection && floatingShowreel) {

      const heroObserver =
        new IntersectionObserver(

          function(entries) {

            entries.forEach(
              function(entry) {

                floatingShowreel.classList.toggle(
                  "visible",
                  !entry.isIntersecting
                );
              }
            );
          },
          {
            threshold: 0.12
          }
        );

      heroObserver.observe(
        heroSection
      );
    }

    // THE FEED: seamless slow drift, wheel acceleration and pointer/touch dragging.
    const newDropGrid = document.getElementById("newDropGrid");

    if (newDropGrid) {
      // Disable mandatory snap so tiny animation-frame steps can move continuously.
      newDropGrid.style.scrollSnapType = "none";
      newDropGrid.style.scrollBehavior = "auto";
      const originalCards = Array.from(newDropGrid.children);
      const originalCount = originalCards.length;

      if (originalCount > 1) {
        const before = document.createDocumentFragment();
        const after = document.createDocumentFragment();
        originalCards.forEach(card => before.appendChild(card.cloneNode(true)));
        originalCards.forEach(card => after.appendChild(card.cloneNode(true)));
        newDropGrid.prepend(before);
        newDropGrid.append(after);

        const feedCards = Array.from(newDropGrid.querySelectorAll(".new-drop-card"));
        const isFeedMobile = window.matchMedia("(max-width: 800px)").matches;
        let feedGap = 0;
        let loopWidth = 0;
        const measureLoop = () => {
          feedGap = parseFloat(getComputedStyle(newDropGrid).columnGap) || 0;
          loopWidth = originalCards.reduce((sum, card) => {
            return sum + card.offsetWidth + feedGap;
          }, 0);
          if (loopWidth > 0 && newDropGrid.scrollLeft < loopWidth * .5) {
            newDropGrid.scrollLeft = loopWidth;
          }
        };

        requestAnimationFrame(() => {
          measureLoop();
          // Start with the first original post centered in the visible carousel,
          // rather than aligning its left edge with the viewport.
          const firstCard = originalCards[0];
          const centerOffset = firstCard
            ? (newDropGrid.clientWidth - firstCard.offsetWidth) / 2
            : 0;
          newDropGrid.scrollLeft = Math.max(0, loopWidth - centerOffset);
          updateActiveCard();
        });

        // Slow, visible ambient glide (pixels per second).
        let speed = 24;
        let wheelVelocity = 0;
        let hoverDirection = 0;
        let hoverVelocity = 0;
        let isArrowAnimating = false;
        let arrowAnimationFrame = 0;
        let lastFrame = 0;
        let lastActiveUpdate = 0;
        let pointerDown = false;
        let pointerId = null;
        let startX = 0;
        let startScroll = 0;
        let dragged = false;
        let resumeAt = 0;

        function updateActiveCard() {
          const viewportWidth = newDropGrid.clientWidth;
          const center = newDropGrid.scrollLeft + viewportWidth / 2;
          const cards = feedCards;
          if (!cards.length) return;

          // The grid is positioned, so offsetLeft and scrollLeft share the same coordinate system.
          const centers = cards.map(card => card.offsetLeft + card.offsetWidth / 2);
          let closestIndex = 0;
          let closestDistance = Infinity;
          centers.forEach((cardCenter, index) => {
            const distance = Math.abs(cardCenter - center);
            if (distance < closestDistance) {
              closestDistance = distance;
              closestIndex = index;
            }
          });

          cards.forEach((card, index) => {
            const signed = (centers[index] - center) / Math.max(viewportWidth * .42, 1);
            const distance = Math.abs(signed);
            const rank = Math.abs(index - closestIndex);
            const curve = Math.min(distance, 1.65);
            const angle = Math.max(-26, Math.min(26, -signed * 22));
            const scale = 1;
            const opacity = 1;
            const depth = Math.max(-190, 64 - curve * 150);

            // Keep the featured card and its immediate neighbours separated.
            // Only cards from rank 2 outward move inward, stacking over one another.
            const mobile = isFeedMobile;
            const overlapPerStep = card.offsetWidth * (mobile ? .56 : .62) + feedGap;
            const overlap = rank <= 1 ? 0 : (rank - 1) * overlapPerStep;
            const shift = -Math.sign(signed) * overlap;
            const responsiveAngle = mobile ? angle * .62 : angle;
            const responsiveDepth = mobile ? Math.max(-105, 38 - curve * 92) : depth;
            card.style.setProperty("--feed-shift", `${shift.toFixed(1)}px`);
            card.style.zIndex = String(Math.max(1, 90 - rank * 10));
            card.style.setProperty("--feed-rotate", `${responsiveAngle.toFixed(2)}deg`);
            card.style.setProperty("--feed-scale", "1");
            card.style.setProperty("--feed-opacity", "1");
            card.style.setProperty("--feed-depth", `${responsiveDepth.toFixed(1)}px`);
            card.style.setProperty("--feed-brightness", "1");
          });

          cards.forEach(card => card.classList.remove("is-active"));
          const active = cards[closestIndex];
          if (active) {
            active.classList.add("is-active");
            active.style.zIndex = "120";
          }
        }

        function normalizeLoop() {
          if (!loopWidth) return;
          if (newDropGrid.scrollLeft >= loopWidth * 2) newDropGrid.scrollLeft -= loopWidth;
          else if (newDropGrid.scrollLeft <= 1) newDropGrid.scrollLeft += loopWidth;
        }

        function animate(timestamp) {
          if (!lastFrame) lastFrame = timestamp;
          const dt = Math.min((timestamp - lastFrame) / 1000, .05);
          lastFrame = timestamp;

          if (!pointerDown && !isArrowAnimating && timestamp > resumeAt) {
            // Integrate a damped velocity for continuous autoplay and fluid wheel momentum.
            const targetHoverVelocity = Math.sign(hoverDirection) * Math.pow(Math.abs(hoverDirection), 0.62) * 820;
            hoverVelocity += (targetHoverVelocity - hoverVelocity) * (1 - Math.exp(-5.5 * dt));
            newDropGrid.scrollLeft += (speed + wheelVelocity + hoverVelocity) * dt;
            wheelVelocity *= Math.exp(-5.2 * dt);
            if (Math.abs(wheelVelocity) < 0.15) wheelVelocity = 0;
            normalizeLoop();
          }

          if (timestamp - lastActiveUpdate > (isFeedMobile ? 110 : 65)) {
            updateActiveCard();
            lastActiveUpdate = timestamp;
          }
          requestAnimationFrame(animate);
        }
        requestAnimationFrame(animate);

        const moveByCard = direction => {
          const cards = feedCards;
          if (!cards.length) return;

          // Use layout coordinates (offsetLeft/offsetWidth), not transformed
          // bounding boxes, to identify and center exactly one adjacent card.
          const currentCenter = newDropGrid.scrollLeft + newDropGrid.clientWidth / 2;
          let nearestIndex = 0;
          let nearestDistance = Infinity;
          cards.forEach((card, index) => {
            const center = card.offsetLeft + card.offsetWidth / 2;
            const distance = Math.abs(center - currentCenter);
            if (distance < nearestDistance) {
              nearestDistance = distance;
              nearestIndex = index;
            }
          });

          const target = cards[nearestIndex + direction];
          if (!target) return;

          const startLeft = newDropGrid.scrollLeft;
          const destination = target.offsetLeft + target.offsetWidth / 2 - newDropGrid.clientWidth / 2;
          const distance = destination - startLeft;
          const duration = 620;
          const startedAt = performance.now();

          if (arrowAnimationFrame) cancelAnimationFrame(arrowAnimationFrame);
          isArrowAnimating = true;
          wheelVelocity = 0;
          hoverVelocity = 0;
          hoverDirection = 0;

          const easeInOut = t => t < .5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;

          const step = now => {
            const progress = Math.min(1, (now - startedAt) / duration);
            newDropGrid.scrollLeft = startLeft + distance * easeInOut(progress);
            updateActiveCard();

            if (progress < 1) {
              arrowAnimationFrame = requestAnimationFrame(step);
            } else {
              newDropGrid.scrollLeft = destination;
              normalizeLoop();
              updateActiveCard();
              isArrowAnimating = false;
              arrowAnimationFrame = 0;
              resumeAt = performance.now() + 450;
            }
          };
          arrowAnimationFrame = requestAnimationFrame(step);
        };
        document.getElementById("newDropPrev")?.addEventListener("click", () => moveByCard(-1));
        document.getElementById("newDropNext")?.addEventListener("click", () => moveByCard(1));

        // Hover steering is attached to the whole carousel, not only the scrolling strip.
        const carouselArea = newDropGrid.closest(".new-drop-carousel") || newDropGrid;
        carouselArea.addEventListener("pointermove", event => {
          if (event.pointerType !== "mouse" || pointerDown) return;
          const rect = carouselArea.getBoundingClientRect();
          const edgeZone = Math.min(220, rect.width * .24);
          const leftDistance = event.clientX - rect.left;
          const rightDistance = rect.right - event.clientX;
          if (leftDistance >= 0 && leftDistance < edgeZone) {
            hoverDirection = -Math.pow(1 - leftDistance / edgeZone, 0.72);
          } else if (rightDistance >= 0 && rightDistance < edgeZone) {
            hoverDirection = Math.pow(1 - rightDistance / edgeZone, 0.72);
          } else {
            hoverDirection = 0;
          }
        });
        carouselArea.addEventListener("pointerleave", () => {
          hoverDirection = 0;
        });

        // Leave wheel and touch scrolling to the browser; this avoids hijacking vertical page scroll on phones.

        newDropGrid.addEventListener("pointerdown", event => {
          if (event.pointerType === "mouse" && event.button !== 0) return;
          pointerDown = true;
          pointerId = event.pointerId;
          startX = event.clientX;
          startScroll = newDropGrid.scrollLeft;
          dragged = false;
          newDropGrid.classList.add("dragging","is-dragging");
          // Do not capture the pointer on the carousel: pointer capture retargets
          // clicks to the container and prevents the Instagram anchor from opening.
        });

        document.addEventListener("pointermove", event => {
          if (!pointerDown || event.pointerId !== pointerId) return;
          const delta = event.clientX - startX;
          if (Math.abs(delta) > 6) dragged = true;
          if (dragged) {
            newDropGrid.scrollLeft = startScroll - delta;
            normalizeLoop();
            updateActiveCard();
          }
        });

        function endPointer(event) {
          if (!pointerDown || (event && event.pointerId !== pointerId)) return;
          pointerDown = false;
          newDropGrid.classList.remove("dragging","is-dragging");
          resumeAt = performance.now() + 250;
          if (dragged) {
            newDropGrid.dataset.justDragged = "true";
            setTimeout(() => delete newDropGrid.dataset.justDragged, 350);
          }
          pointerId = null;
        }
        document.addEventListener("pointerup", endPointer);
        document.addEventListener("pointercancel", endPointer);
        newDropGrid.addEventListener("click", event => {
          if (newDropGrid.dataset.justDragged === "true") {
            event.preventDefault();
            event.stopPropagation();
          }
        }, true);

        window.addEventListener("resize", () => {
          measureLoop();
          normalizeLoop();
          updateActiveCard();
        });
        document.addEventListener("visibilitychange", () => {
          lastFrame = 0;
        });
      }
    }

    // ARCHIVES: resolve hover and clicks from the visible strip of each overlapping card.
    const archivesGrid = document.querySelector(".archives-section .grid");
    if (archivesGrid) {
      const archiveCards = Array.from(archivesGrid.querySelectorAll(".project"));
      let activeArchiveCard = null;
      const setArchiveHover = card => {
        if (card === activeArchiveCard) return;
        activeArchiveCard = card;
        archivesGrid.classList.toggle("archive-clickable", !!card);
        archiveCards.forEach(item => item.classList.toggle("is-hovered", item === card));
      };
      const getArchiveCardAt = (x, y) => {
        const ordered = archiveCards
          .map(card => ({card, rect: card.getBoundingClientRect()}))
          .filter(item => x >= item.rect.left && x <= item.rect.right)
          .sort((a, b) => a.rect.top - b.rect.top);
        for (let i = 0; i < ordered.length; i++) {
          const current = ordered[i];
          const nextTop = i + 1 < ordered.length ? ordered[i + 1].rect.top : current.rect.bottom;
          if (y >= current.rect.top && y < Math.min(current.rect.bottom, nextTop)) return current.card;
        }
        return null;
      };
      archivesGrid.addEventListener("pointermove", event => {
        if (event.pointerType && event.pointerType !== "mouse") return;
        setArchiveHover(getArchiveCardAt(event.clientX, event.clientY));
      });
      archivesGrid.addEventListener("pointerleave", () => setArchiveHover(null));
      archivesGrid.addEventListener("click", event => {
        // On touch devices, trust the browser's hit-tested target. Geometric
        // rectangle checks are unreliable when transformed sleeves overlap.
        const touchMode = window.matchMedia("(hover: none), (pointer: coarse)").matches;
        const targetCard = event.target instanceof Element
          ? event.target.closest(".project")
          : null;
        const card = touchMode
          ? targetCard
          : (activeArchiveCard || targetCard || getArchiveCardAt(event.clientX, event.clientY));
        if (!card || !archivesGrid.contains(card)) return;
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        if (typeof card.onclick === "function") card.onclick.call(card, event);
      }, true);
      archivesGrid.addEventListener("focusin", event => {
        const card = event.target.closest(".project");
        if (card) setArchiveHover(card);
      });
      archivesGrid.addEventListener("focusout", event => {
        if (!archivesGrid.contains(event.relatedTarget)) setArchiveHover(null);
      });
    }

    const aboutSection = document.querySelector(".about");
    const aboutLiquid = document.getElementById("aboutLiquid");

    if (aboutSection) {
      const aboutRevealObserver =
        new IntersectionObserver(
          function(entries) {
            entries.forEach(
              function(entry) {
                if (entry.isIntersecting) {
                  aboutSection.classList.add("is-visible");
                  aboutRevealObserver.unobserve(aboutSection);
                }
              }
            );
          },
          {
            threshold: 0.28
          }
        );

      aboutRevealObserver.observe(aboutSection);
    }

    if (aboutSection && aboutLiquid && window.matchMedia("(min-width: 801px)").matches) {
      aboutSection.addEventListener("mousemove", function(event) {
        const rect = aboutSection.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        aboutLiquid.style.setProperty("--about-x", `${x * 26}px`);
        aboutLiquid.style.setProperty("--about-y", `${y * 18}px`);
      });

      aboutSection.addEventListener("mouseleave", function() {
        aboutLiquid.style.setProperty("--about-x", "0px");
        aboutLiquid.style.setProperty("--about-y", "0px");
      });
    }

    updateNewDropArrows();


/* Desktop mouse-wheel easing: custom damped motion, independent from CSS smooth scrolling. */
(() => {
  if (window.innerWidth < 801) return;

  const root = document.documentElement;
  const body = document.body;
  root.style.setProperty("scroll-behavior", "auto", "important");
  body.style.setProperty("scroll-behavior", "auto", "important");

  let targetY = window.scrollY;
  let currentY = window.scrollY;
  let velocityY = 0;
  let frame = 0;
  let lastTime = 0;

  const animate = now => {
    if (!lastTime) lastTime = now;
    const dt = Math.min((now - lastTime) / 1000, 0.032);
    lastTime = now;

    const displacement = targetY - currentY;
    const acceleration = displacement * 15 - velocityY * 7.8;
    velocityY += acceleration * dt;
    currentY += velocityY * dt;

    if (Math.abs(targetY - currentY) < 0.5 && Math.abs(velocityY) < 4) {
      currentY = targetY;
      velocityY = 0;
      window.scrollTo(0, currentY);
      frame = 0;
      lastTime = 0;
      return;
    }
    window.scrollTo(0, currentY);
    frame = requestAnimationFrame(animate);
  };

  document.addEventListener("wheel", event => {
    if (event.ctrlKey || event.metaKey || body.style.overflow === "hidden") return;
    if (!event.deltaY || (event.deltaX && Math.abs(event.deltaX) > Math.abs(event.deltaY))) return;
    if (event.target instanceof Element && event.target.closest(
      ".new-drop-grid, .modal, input, textarea, select, [data-native-scroll]"
    )) return;

    event.preventDefault();
    const delta = event.deltaMode === 1 ? event.deltaY * 42 :
      event.deltaMode === 2 ? event.deltaY * window.innerHeight : event.deltaY;
    const maxY = Math.max(0, root.scrollHeight - window.innerHeight);

    if (!frame) {
      currentY = window.scrollY;
      targetY = currentY;
      velocityY = 0;
    }
    targetY = Math.max(0, Math.min(maxY, targetY + delta * 1.35));
    if (!frame) frame = requestAnimationFrame(animate);
  }, { passive: false, capture: true });
})();


