/* ==========================================================================
   PROCEDURAL PIXEL-ART MARIO SPRITE RENDERER
   ========================================================================== */

(function () {
  function drawPixelGrid(ctx, grid, palette, x, y, pixelSize, flipX = false) {
    const cols = grid[0].length;
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < cols; c++) {
        const ch = grid[r][c];
        if (ch === "." || !palette[ch]) continue;
        ctx.fillStyle = palette[ch];
        const drawC = flipX ? cols - 1 - c : c;
        ctx.fillRect(
          Math.round(x + drawC * pixelSize),
          Math.round(y + r * pixelSize),
          pixelSize,
          pixelSize
        );
      }
    }
  }

  const PLAYER_PALETTE = {
    R: "#e52521", // Red cap & shirt
    W: "#ffffff", // Emblem
    H: "#5a3216", // Hair
    S: "#ffcca4", // Skin
    E: "#1c1917", // Eyes / boots / outline
    B: "#049cd8", // Overalls
    Y: "#fbd000"  // Buttons
  };

  const PLAYER_IDLE = [
    "...RRRRR....",
    "..RRRRWRRR..",
    "..HHHSSHE...",
    ".HHSHSSSSE..",
    ".HHSHHSSSS..",
    "..HHSSSSS...",
    "...RRRRR....",
    "..RRBRRBRR..",
    ".RRRBBBBBRR.",
    ".SSBBBBBBSS.",
    "...BYBBYB...",
    "...BBBBBB...",
    "..BBB..BBB..",
    "..EEE..EEE.."
  ];

  const PLAYER_RUN = [
    "...RRRRR....",
    "..RRRRWRRR..",
    "..HHHSSHE...",
    ".HHSHSSSSE..",
    ".HHSHHSSSS..",
    "..HHSSSSS...",
    "...RRRRR....",
    "..RRBRRBRR..",
    ".RRRBBBBBRR.",
    ".SSBBBBBBSS.",
    "...BYBBYB...",
    "..BBBBBBBB..",
    ".EEE....EEE.",
    "............"
  ];

  const PLAYER_JUMP = [
    "...RRRRR..SS",
    "..RRRRWRRRSS",
    "..HHHSSHE...",
    ".HHSHSSSSE..",
    ".HHSHHSSSS..",
    "..HHSSSSS...",
    "..RRRRRRR...",
    ".RRRBRRBR...",
    "SS.BBBBBB...",
    "...BYBBYB...",
    "..BBBBBBBB..",
    ".EEE....EEE.",
    "............",
    "............"
  ];

  const GOOMBA_PALETTE = {
    B: "#9a4b1f",
    D: "#5c2b0e",
    S: "#fbd5b0",
    E: "#1c1917",
    W: "#ffffff"
  };

  const GOOMBA_FRAME_A = [
    "....BBBB....",
    "..BBBBBBBB..",
    ".BBBBBBBBBB.",
    ".BBWWBBWWBB.",
    "BBBWEBBWEBBB",
    "BBBBBBBBBBBB",
    ".DDDDSSDDDD.",
    "...SSSSSS...",
    "..DDD..DDD..",
    ".EEEE..EEEE."
  ];

  const GOOMBA_FRAME_B = [
    "....BBBB....",
    "..BBBBBBBB..",
    ".BBBBBBBBBB.",
    ".BBWWBBWWBB.",
    "BBBWEBBWEBBB",
    "BBBBBBBBBBBB",
    ".DDDDSSDDDD.",
    "...SSSSSS...",
    "...DDD.DDD..",
    "..EEEE.EEEE."
  ];

  window.MarioSprites = {
    drawPlayer(ctx, x, y, w, h, facingRight, state, tick) {
      const grid = state === "jump" ? PLAYER_JUMP : state === "run" && Math.floor(tick / 6) % 2 === 0 ? PLAYER_RUN : PLAYER_IDLE;
      const pSize = Math.max(2, Math.floor(w / 12));
      drawPixelGrid(ctx, grid, PLAYER_PALETTE, x, y, pSize, !facingRight);
    },

    drawGoomba(ctx, x, y, w, h, tick, squished) {
      if (squished) {
        ctx.fillStyle = "#5c2b0e";
        ctx.fillRect(x, y + h - 8, w, 8);
        ctx.fillStyle = "#1c1917";
        ctx.strokeRect(x, y + h - 8, w, 8);
        return;
      }
      const grid = Math.floor(tick / 10) % 2 === 0 ? GOOMBA_FRAME_A : GOOMBA_FRAME_B;
      const pSize = Math.max(2, Math.floor(w / 12));
      drawPixelGrid(ctx, grid, GOOMBA_PALETTE, x, y, pSize, false);
    },

    drawQuestionBlock(ctx, x, y, size, used, tick) {
      ctx.save();
      ctx.fillStyle = used ? "#8b6b4a" : (Math.floor(tick / 16) % 2 === 0 ? "#fbd000" : "#f59e0b");
      ctx.fillRect(x, y, size, size);
      ctx.strokeStyle = "#1c1917";
      ctx.lineWidth = 3;
      ctx.strokeRect(x, y, size, size);

      // Corner rivets
      ctx.fillStyle = used ? "#57422d" : "#b45309";
      const r = 4;
      ctx.fillRect(x + 4, y + 4, r, r);
      ctx.fillRect(x + size - 8, y + 4, r, r);
      ctx.fillRect(x + 4, y + size - 8, r, r);
      ctx.fillRect(x + size - 8, y + size - 8, r, r);

      if (!used) {
        ctx.fillStyle = "#1c1917";
        ctx.font = "bold 18px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("?", x + size / 2 + 1, y + size / 2 + 2);
      }
      ctx.restore();
    },

    drawBrickBlock(ctx, x, y, size, isDark) {
      ctx.save();
      ctx.fillStyle = isDark ? "#1e3a5f" : "#c84c0c";
      ctx.fillRect(x, y, size, size);
      ctx.strokeStyle = "#1c1917";
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, size, size);
      ctx.fillStyle = isDark ? "#0f1e36" : "#7c2d12";
      ctx.fillRect(x, y + size / 2 - 1, size, 2);
      ctx.fillRect(x + size / 2 - 1, y, 2, size / 2);
      ctx.fillRect(x + size / 4, y + size / 2, 2, size / 2);
      ctx.restore();
    },

    drawCoin(ctx, x, y, size, tick) {
      const spin = Math.abs(Math.sin(tick * 0.14));
      const width = Math.max(4, size * 0.65 * spin);
      const cx = x + size / 2;
      const cy = y + size / 2;
      ctx.save();
      ctx.fillStyle = "#fbd000";
      ctx.strokeStyle = "#1c1917";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(cx, cy, width / 2, size * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (width > 8) {
        ctx.fillStyle = "#b45309";
        ctx.fillRect(cx - 1.5, cy - size * 0.2, 3, size * 0.4);
      }
      ctx.restore();
    },

    drawPipe(ctx, x, y, w, h) {
      ctx.save();
      // Pipe body
      ctx.fillStyle = "#43b047";
      ctx.fillRect(x + 4, y + 18, w - 8, h - 18);
      ctx.fillStyle = "#6ee755";
      ctx.fillRect(x + 8, y + 18, 8, h - 18);
      ctx.strokeStyle = "#1c1917";
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 4, y + 18, w - 8, h - 18);

      // Pipe lip
      ctx.fillStyle = "#43b047";
      ctx.fillRect(x, y, w, 18);
      ctx.fillStyle = "#6ee755";
      ctx.fillRect(x + 5, y + 3, 10, 12);
      ctx.strokeRect(x, y, w, 18);
      ctx.restore();
    },

    drawFlagpole(ctx, x, groundY, height) {
      ctx.save();
      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(x, groundY - height, 6, height);
      ctx.strokeStyle = "#1c1917";
      ctx.lineWidth = 2;
      ctx.strokeRect(x, groundY - height, 6, height);

      // Golden finial ball
      ctx.fillStyle = "#fbd000";
      ctx.beginPath();
      ctx.arc(x + 3, groundY - height, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Flag
      ctx.fillStyle = "#e52521";
      ctx.beginPath();
      ctx.moveTo(x + 6, groundY - height + 10);
      ctx.lineTo(x + 42, groundY - height + 24);
      ctx.lineTo(x + 6, groundY - height + 38);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    },

    drawHeroAvatar(canvas) {
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Sky + hills inside avatar frame
      ctx.fillStyle = "#5c94fc";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#43b047";
      ctx.fillRect(0, canvas.height - 16, canvas.width, 16);
      drawPixelGrid(ctx, PLAYER_IDLE, PLAYER_PALETTE, 18, 12, 5, false);
    }
  };
})();
