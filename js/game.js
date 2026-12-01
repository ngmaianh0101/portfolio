/* ==========================================================================
   PLAYABLE SUPER MARIO STAGE ENGINE (5 ESCALATING STAGES TO UNLOCK PORTFOLIO)
   ========================================================================== */

(function () {
  const WIDTH = 640;
  const HEIGHT = 300;
  const GROUND_Y = 256;

  function buildStageLayout(stageIndex) {
    const layouts = [
      // Stage 0 (Easy): Hit ? block, grab coins, enter pipe
      {
        requiredCoins: 0,
        pits: [],
        movingPlatforms: [],
        flyingHazards: [],
        blocks: [
          { x: 180, y: 170, size: 32, kind: "brick", used: false, bumpY: 0 },
          { x: 212, y: 170, size: 32, kind: "question", used: false, bumpY: 0 },
          { x: 244, y: 170, size: 32, kind: "brick", used: false, bumpY: 0 }
        ],
        coins: [
          { x: 196, y: 126, size: 22, taken: false },
          { x: 228, y: 126, size: 22, taken: false },
          { x: 380, y: 205, size: 22, taken: false }
        ],
        enemies: [],
        goal: { type: "pipe", x: 525, y: GROUND_Y - 54, w: 56, h: 54 }
      },
      // Stage 1 (Normal): 1 patrolling Goomba + brick stairs
      {
        requiredCoins: 0,
        pits: [],
        movingPlatforms: [],
        flyingHazards: [],
        blocks: [
          { x: 145, y: 176, size: 32, kind: "question", used: false, bumpY: 0 },
          { x: 270, y: 156, size: 32, kind: "brick", used: false, bumpY: 0 },
          { x: 302, y: 156, size: 32, kind: "question", used: false, bumpY: 0 },
          { x: 334, y: 156, size: 32, kind: "brick", used: false, bumpY: 0 }
        ],
        coins: [
          { x: 276, y: 116, size: 22, taken: false },
          { x: 308, y: 116, size: 22, taken: false },
          { x: 430, y: 210, size: 22, taken: false }
        ],
        enemies: [
          { x: 360, y: GROUND_Y - 26, w: 30, h: 26, vx: -1.35, minX: 190, maxX: 485, squished: false, squishTimer: 0 }
        ],
        goal: { type: "pipe", x: 530, y: GROUND_Y - 62, w: 56, h: 62 }
      },
      // Stage 2 (Tricky): 1 pit jump + 2 faster Goombas + elevated ? blocks
      {
        requiredCoins: 0,
        pits: [{ x1: 260, x2: 330 }],
        movingPlatforms: [],
        flyingHazards: [],
        blocks: [
          { x: 140, y: 174, size: 32, kind: "question", used: false, bumpY: 0 },
          { x: 256, y: 154, size: 32, kind: "brick", used: false, bumpY: 0 },
          { x: 288, y: 154, size: 32, kind: "question", used: false, bumpY: 0 },
          { x: 320, y: 154, size: 32, kind: "brick", used: false, bumpY: 0 }
        ],
        coins: [
          { x: 145, y: 130, size: 22, taken: false },
          { x: 293, y: 112, size: 22, taken: false },
          { x: 430, y: 205, size: 22, taken: false }
        ],
        enemies: [
          { x: 180, y: GROUND_Y - 26, w: 30, h: 26, vx: 1.55, minX: 110, maxX: 250, squished: false, squishTimer: 0 },
          { x: 410, y: GROUND_Y - 26, w: 30, h: 26, vx: -1.65, minX: 342, maxX: 505, squished: false, squishTimer: 0 }
        ],
        goal: { type: "pipe", x: 530, y: GROUND_Y - 68, w: 56, h: 68 }
      },
      // Stage 3 (Hard): 2 pits + moving platform + 1 flying bobbing hazard + 2 fast Goombas
      {
        requiredCoins: 0,
        pits: [
          { x1: 185, x2: 248 },
          { x1: 375, x2: 445 }
        ],
        movingPlatforms: [
          { x: 255, y: 184, w: 68, h: 14, vx: 1.35, minX: 185, maxX: 305 }
        ],
        flyingHazards: [
          { x: 335, baseY: 135, w: 24, h: 24, amp: 32, speed: 0.065, phase: 0 }
        ],
        blocks: [
          { x: 115, y: 182, size: 32, kind: "question", used: false, bumpY: 0 },
          { x: 394, y: 158, size: 32, kind: "question", used: false, bumpY: 0 }
        ],
        coins: [
          { x: 210, y: 138, size: 22, taken: false },
          { x: 399, y: 114, size: 22, taken: false },
          { x: 475, y: 206, size: 22, taken: false }
        ],
        enemies: [
          { x: 280, y: GROUND_Y - 26, w: 30, h: 26, vx: 1.75, minX: 254, maxX: 368, squished: false, squishTimer: 0 },
          { x: 470, y: GROUND_Y - 26, w: 30, h: 26, vx: -1.75, minX: 452, maxX: 520, squished: false, squishTimer: 0 }
        ],
        goal: { type: "pipe", x: 535, y: GROUND_Y - 72, w: 56, h: 72 }
      },
      // Stage 4 (Final Boss Course): 2 pits + moving platform + 2 flying hazards + 2 fast Goombas + 2 coins required!
      {
        requiredCoins: 2,
        pits: [
          { x1: 170, x2: 235 },
          { x1: 355, x2: 430 }
        ],
        movingPlatforms: [
          { x: 360, y: 182, w: 66, h: 14, vx: 1.55, minX: 345, maxX: 425 }
        ],
        flyingHazards: [
          { x: 202, baseY: 146, w: 24, h: 24, amp: 36, speed: 0.075, phase: 0 },
          { x: 470, baseY: 144, w: 24, h: 24, amp: 38, speed: 0.08, phase: 2.1 }
        ],
        blocks: [
          { x: 110, y: 176, size: 32, kind: "question", used: false, bumpY: 0 },
          { x: 265, y: 158, size: 32, kind: "brick", used: false, bumpY: 0 },
          { x: 297, y: 158, size: 32, kind: "question", used: false, bumpY: 0 }
        ],
        coins: [
          { x: 115, y: 132, size: 22, taken: false },
          { x: 302, y: 114, size: 22, taken: false },
          { x: 390, y: 132, size: 22, taken: false }
        ],
        enemies: [
          { x: 260, y: GROUND_Y - 26, w: 30, h: 26, vx: 1.9, minX: 240, maxX: 348, squished: false, squishTimer: 0 },
          { x: 465, y: GROUND_Y - 26, w: 30, h: 26, vx: -1.9, minX: 438, maxX: 525, squished: false, squishTimer: 0 }
        ],
        goal: { type: "flag", x: 545, y: GROUND_Y - 150, w: 46, h: 150 }
      }
    ];

    return layouts[Math.max(0, Math.min(stageIndex, layouts.length - 1))];
  }

  class MarioStageGame {
    constructor(canvas, callbacks) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.callbacks = callbacks || {};

      this.stageIndex = 0;
      this.running = false;
      this.cleared = false;
      this.tick = 0;
      this.theme = "light";
      this.stageCoins = 0;
      this.warnCooldown = 0;

      this.keys = { left: false, right: false, jump: false };
      this.popups = [];
      this.particles = [];

      this.resetStage(0, false);
      this.bindInputs();
      this.loop();
    }

    setTheme(theme) {
      this.theme = theme;
    }

    resetStage(stageIndex, autoStart = false) {
      this.stageIndex = stageIndex;
      this.cleared = false;
      this.running = autoStart;
      this.stageCoins = 0;
      this.warnCooldown = 0;
      this.popups = [];
      this.particles = [];
      this.layout = buildStageLayout(stageIndex);

      this.player = {
        x: 34,
        y: GROUND_Y - 34,
        w: 28,
        h: 34,
        vx: 0,
        vy: 0,
        onGround: true,
        facingRight: true,
        invuln: 0
      };
    }

    respawnPlayer(msg = "OOPS!") {
      const p = this.player;
      p.x = 34;
      p.y = GROUND_Y - 34;
      p.vx = 0;
      p.vy = 0;
      p.onGround = true;
      p.invuln = 45;
      window.MarioAudio.playSfx("hurt");
      this.spawnPopup(msg, 64, GROUND_Y - 46, "#f87171");
    }

    start() {
      this.cleared = false;
      this.running = true;
    }

    spawnPopup(text, x, y, color = "#fbd000") {
      this.popups.push({ text, x, y, life: 45, color });
    }

    spawnBurst(x, y, color = "#fbd000") {
      for (let i = 0; i < 8; i++) {
        this.particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 4.5,
          vy: -Math.random() * 4.5 - 1,
          size: 4 + Math.random() * 3,
          color,
          life: 24
        });
      }
    }

    bindInputs() {
      const setKey = (code, isDown, e) => {
        if (!this.running) return;
        if (code === "ArrowLeft" || code === "KeyA") this.keys.left = isDown;
        if (code === "ArrowRight" || code === "KeyD") this.keys.right = isDown;
        if (code === "Space" || code === "ArrowUp" || code === "KeyW") {
          if (isDown && this.player.onGround) {
            this.player.vy = -10.9;
            this.player.onGround = false;
            window.MarioAudio.playSfx("jump");
          }
          this.keys.jump = isDown;
          if (e && code === "Space") e.preventDefault();
        }
      };

      window.addEventListener("keydown", (e) => setKey(e.code, true, e));
      window.addEventListener("keyup", (e) => setKey(e.code, false, e));

      const holdBtn = (id, keyName) => {
        const el = document.getElementById(id);
        if (!el) return;
        const down = (ev) => {
          ev.preventDefault();
          el.classList.add("pressed");
          if (keyName === "jump") {
            if (!this.running) {
              this.callbacks.onStartRequested && this.callbacks.onStartRequested();
            }
            if (this.player.onGround) {
              this.player.vy = -10.9;
              this.player.onGround = false;
              window.MarioAudio.playSfx("jump");
            }
          }
          this.keys[keyName] = true;
        };
        const up = () => {
          el.classList.remove("pressed");
          this.keys[keyName] = false;
        };
        el.addEventListener("pointerdown", down);
        window.addEventListener("pointerup", up);
        el.addEventListener("pointerleave", up);
      };

      holdBtn("ctrl-left", "left");
      holdBtn("ctrl-right", "right");
      holdBtn("ctrl-jump", "jump");
    }

    rectsOverlap(a, b) {
      return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    }

    isOverPit(centerX) {
      return this.layout.pits.some((pit) => centerX > pit.x1 + 6 && centerX < pit.x2 - 6);
    }

    update() {
      this.tick++;
      if (this.warnCooldown > 0) this.warnCooldown--;

      this.popups.forEach((p) => {
        p.y -= 0.9;
        p.life--;
      });
      this.popups = this.popups.filter((p) => p.life > 0);

      this.particles.forEach((pt) => {
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vy += 0.25;
        pt.life--;
      });
      this.particles = this.particles.filter((pt) => pt.life > 0);

      if (!this.running || this.cleared) return;

      const p = this.player;
      if (p.invuln > 0) p.invuln--;

      const speed = 3.55;
      if (this.keys.left) {
        p.vx = -speed;
        p.facingRight = false;
      } else if (this.keys.right) {
        p.vx = speed;
        p.facingRight = true;
      } else {
        p.vx *= 0.72;
        if (Math.abs(p.vx) < 0.2) p.vx = 0;
      }

      p.x += p.vx;
      p.x = Math.max(8, Math.min(WIDTH - p.w - 8, p.x));

      p.vy += 0.54;
      const prevY = p.y;
      p.y += p.vy;
      p.onGround = false;

      // Ground collision (skip if over pit!)
      if (!this.isOverPit(p.x + p.w / 2) && prevY + p.h <= GROUND_Y + 8 && p.y + p.h >= GROUND_Y) {
        p.y = GROUND_Y - p.h;
        p.vy = 0;
        p.onGround = true;
      }

      // Fell into pit
      if (p.y > HEIGHT + 10) {
        this.respawnPlayer("FALL!");
        return;
      }

      // Moving platforms
      this.layout.movingPlatforms.forEach((mp) => {
        mp.x += mp.vx;
        if (mp.x <= mp.minX || mp.x + mp.w >= mp.maxX + mp.w) {
          mp.vx *= -1;
        }
        if (
          p.vy >= 0 &&
          prevY + p.h <= mp.y + 8 &&
          p.y + p.h >= mp.y &&
          p.x + p.w > mp.x &&
          p.x < mp.x + mp.w
        ) {
          p.y = mp.y - p.h;
          p.vy = 0;
          p.x += mp.vx;
          p.onGround = true;
        }
      });

      // Blocks collision
      this.layout.blocks.forEach((b) => {
        if (b.bumpY < 0) b.bumpY += 1.5;
        const box = { x: b.x, y: b.y, w: b.size, h: b.size };
        if (!this.rectsOverlap(p, box)) return;

        if (prevY + p.h <= b.y + 8 && p.vy >= 0) {
          p.y = b.y - p.h;
          p.vy = 0;
          p.onGround = true;
        } else if (prevY >= b.y + b.size - 8 && p.vy < 0) {
          p.y = b.y + b.size;
          p.vy = 1.5;
          b.bumpY = -8;
          if (b.kind === "question" && !b.used) {
            b.used = true;
            this.stageCoins++;
            window.MarioAudio.playSfx("coin");
            this.spawnPopup("+200", b.x + 16, b.y - 10);
            this.spawnBurst(b.x + 16, b.y, "#fbd000");
            this.callbacks.onCoin && this.callbacks.onCoin(1);
            this.callbacks.onScore && this.callbacks.onScore(200);
          } else {
            window.MarioAudio.playSfx("bump");
          }
        } else {
          if (p.x + p.w / 2 < b.x + b.size / 2) {
            p.x = b.x - p.w;
          } else {
            p.x = b.x + b.size;
          }
        }
      });

      // Coins pickup
      this.layout.coins.forEach((c) => {
        if (c.taken) return;
        const coinBox = { x: c.x, y: c.y, w: c.size, h: c.size };
        if (this.rectsOverlap(p, coinBox)) {
          c.taken = true;
          this.stageCoins++;
          window.MarioAudio.playSfx("coin");
          this.spawnPopup("+100", c.x + 10, c.y);
          this.spawnBurst(c.x + 10, c.y + 10, "#fbd000");
          this.callbacks.onCoin && this.callbacks.onCoin(1);
          this.callbacks.onScore && this.callbacks.onScore(100);
        }
      });

      // Ground Goomba enemies
      this.layout.enemies.forEach((e) => {
        if (e.squished) {
          e.squishTimer--;
          return;
        }
        e.x += e.vx;
        if (e.x <= e.minX || e.x + e.w >= e.maxX) {
          e.vx *= -1;
        }
        if (this.rectsOverlap(p, e)) {
          if (p.vy > 0 && prevY + p.h <= e.y + 12) {
            e.squished = true;
            e.squishTimer = 28;
            p.vy = -8;
            window.MarioAudio.playSfx("stomp");
            this.spawnPopup("+150", e.x + 14, e.y - 8, "#4ade80");
            this.spawnBurst(e.x + 15, e.y + 10, "#9a4b1f");
            this.callbacks.onScore && this.callbacks.onScore(150);
          } else if (p.invuln === 0) {
            p.invuln = 50;
            p.vx = p.x < e.x ? -5 : 5;
            p.vy = -5.8;
            window.MarioAudio.playSfx("hurt");
            this.spawnPopup("OUCH!", p.x + 12, p.y - 10, "#f87171");
          }
        }
      });
      this.layout.enemies = this.layout.enemies.filter((e) => !e.squished || e.squishTimer > 0);

      // Flying hazards
      this.layout.flyingHazards.forEach((fh) => {
        const fy = fh.baseY + Math.sin(this.tick * fh.speed + fh.phase) * fh.amp;
        const box = { x: fh.x, y: fy, w: fh.w, h: fh.h };
        if (this.rectsOverlap(p, box) && p.invuln === 0) {
          p.invuln = 55;
          p.vx = -4.5;
          p.vy = -5.5;
          window.MarioAudio.playSfx("hurt");
          this.spawnPopup("HIT!", p.x + 12, p.y - 10, "#f87171");
        }
      });

      // Goal collision
      const g = this.layout.goal;
      if (this.rectsOverlap(p, g)) {
        if (this.stageCoins < this.layout.requiredCoins) {
          if (this.warnCooldown === 0) {
            this.warnCooldown = 45;
            window.MarioAudio.playSfx("bump");
            this.spawnPopup(`NEED ${this.layout.requiredCoins} COINS!`, g.x - 45, g.y - 12, "#fbd000");
          }
          return;
        }
        this.cleared = true;
        this.running = false;
        window.MarioAudio.playSfx(g.type === "flag" ? "stageClear" : "pipe");
        this.spawnPopup("CLEAR! +500", g.x + 10, g.y - 12, "#4ade80");
        this.spawnBurst(g.x + 20, g.y + 15, "#4ade80");
        this.callbacks.onScore && this.callbacks.onScore(500);
        this.callbacks.onStageClear && this.callbacks.onStageClear(this.stageIndex);
      }
    }

    drawBackground(ctx) {
      const isDark = this.theme === "dark";
      const grad = ctx.createLinearGradient(0, 0, 0, HEIGHT);
      if (isDark) {
        grad.addColorStop(0, "#090d24");
        grad.addColorStop(1, "#162044");
      } else {
        grad.addColorStop(0, "#3b7be8");
        grad.addColorStop(1, "#8cc4ff");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      if (isDark) {
        ctx.fillStyle = "#fde047";
        [[70, 42], [180, 74], [290, 32], [430, 58], [560, 40]].forEach(([sx, sy], i) => {
          if ((this.tick + i * 15) % 45 < 34) ctx.fillRect(sx, sy, 3, 3);
        });
      } else {
        ctx.fillStyle = "rgba(255,255,255,0.88)";
        [[80, 48], [290, 34], [470, 56]].forEach(([cx, cy]) => {
          ctx.beginPath();
          ctx.arc(cx, cy, 16, 0, Math.PI * 2);
          ctx.arc(cx + 18, cy - 6, 20, 0, Math.PI * 2);
          ctx.arc(cx + 38, cy, 15, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      ctx.fillStyle = isDark ? "#1b2e52" : "#2ea443";
      ctx.beginPath();
      ctx.arc(110, GROUND_Y, 68, Math.PI, 0);
      ctx.arc(360, GROUND_Y, 85, Math.PI, 0);
      ctx.fill();

      // Ground segments excluding pits
      for (let gx = 0; gx < WIDTH; gx += 32) {
        const center = gx + 16;
        if (this.isOverPit(center)) {
          // Lava/chasm glow at bottom
          ctx.fillStyle = isDark ? "#7f1d1d" : "#dc2626";
          ctx.fillRect(gx, HEIGHT - 12, 32, 12);
          continue;
        }
        ctx.fillStyle = isDark ? "#2563eb" : "#3da341";
        ctx.fillRect(gx, GROUND_Y, 32, 8);
        ctx.fillStyle = isDark ? "#1e293b" : "#c84c0c";
        ctx.fillRect(gx, GROUND_Y + 8, 32, HEIGHT - GROUND_Y - 8);
        ctx.strokeStyle = "#181512";
        ctx.lineWidth = 2;
        ctx.strokeRect(gx, GROUND_Y + 8, 32, 36);
      }
    }

    draw() {
      const ctx = this.ctx;
      const isDark = this.theme === "dark";
      this.drawBackground(ctx);

      // Moving platforms
      this.layout.movingPlatforms.forEach((mp) => {
        ctx.fillStyle = "#fbd000";
        ctx.fillRect(mp.x, mp.y, mp.w, mp.h);
        ctx.strokeStyle = "#181512";
        ctx.lineWidth = 2;
        ctx.strokeRect(mp.x, mp.y, mp.w, mp.h);
      });

      // Blocks
      this.layout.blocks.forEach((b) => {
        const drawY = b.y + b.bumpY;
        if (b.kind === "question") {
          window.MarioSprites.drawQuestionBlock(ctx, b.x, drawY, b.size, b.used, this.tick);
        } else {
          window.MarioSprites.drawBrickBlock(ctx, b.x, drawY, b.size, isDark);
        }
      });

      // Coins
      this.layout.coins.forEach((c) => {
        if (!c.taken) window.MarioSprites.drawCoin(ctx, c.x, c.y, c.size, this.tick);
      });

      // Goal
      const g = this.layout.goal;
      if (g.type === "pipe") {
        window.MarioSprites.drawPipe(ctx, g.x, g.y, g.w, g.h);
      } else {
        window.MarioSprites.drawFlagpole(ctx, g.x + 12, GROUND_Y, g.h);
      }

      // Flying hazards (spiny/fire-orb style)
      this.layout.flyingHazards.forEach((fh) => {
        const fy = fh.baseY + Math.sin(this.tick * fh.speed + fh.phase) * fh.amp;
        ctx.save();
        ctx.fillStyle = "#ef4444";
        ctx.strokeStyle = "#181512";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(fh.x + fh.w / 2, fy + fh.h / 2, fh.w / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#fde047";
        ctx.fillRect(fh.x + 6, fy + 6, 4, 4);
        ctx.fillRect(fh.x + 14, fy + 6, 4, 4);
        ctx.restore();
      });

      // Ground enemies
      this.layout.enemies.forEach((e) => {
        window.MarioSprites.drawGoomba(ctx, e.x, e.y, e.w, e.h, this.tick, e.squished);
      });

      // Player
      const p = this.player;
      if (p.invuln % 6 < 4) {
        const state = !p.onGround ? "jump" : Math.abs(p.vx) > 0.35 ? "run" : "idle";
        window.MarioSprites.drawPlayer(ctx, p.x, p.y, p.w, p.h, p.facingRight, state, this.tick);
      }

      // Required coins indicator on Stage 4
      if (this.layout.requiredCoins > 0) {
        ctx.save();
        ctx.fillStyle = "rgba(15, 23, 42, 0.78)";
        ctx.fillRect(10, 10, 140, 24);
        ctx.fillStyle = this.stageCoins >= this.layout.requiredCoins ? "#4ade80" : "#fbd000";
        ctx.font = "bold 11px monospace";
        ctx.fillText(`COINS: ${this.stageCoins}/${this.layout.requiredCoins}`, 20, 26);
        ctx.restore();
      }

      // Particles & Popups
      this.particles.forEach((pt) => {
        ctx.fillStyle = pt.color;
        ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
      });

      this.popups.forEach((pop) => {
        ctx.save();
        ctx.font = "bold 12px monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = "#181512";
        ctx.fillText(pop.text, pop.x + 1, pop.y + 1);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x, pop.y);
        ctx.restore();
      });
    }

    loop() {
      this.update();
      this.draw();
      window.requestAnimationFrame(() => this.loop());
    }
  }

  window.MarioStageGame = MarioStageGame;
})();
