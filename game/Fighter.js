class Fighter {
  constructor(x, y, w, h, hp, facingRight) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.vx = 0;
    this.vy = 0;
    this.hp = hp;
    this.maxHp = hp;
    this.facingRight = facingRight;
    this.state = C.FIGHTER_STATES.IDLE;
    this.stateTimer = 0;
    this.onGround = true;
    this.hitbox = null;
    this.hurtFlash = 0;
    this.dead = false;
  }

  get cx() { return this.x + this.w / 2; }
  get bottom() { return this.y + this.h; }

  applyGravity(dt) {
    if (!this.onGround) {
      this.vy += C.BUCK.GRAVITY * dt * 60;
    }
  }

  applyPhysics() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.y + this.h >= C.GROUND) {
      this.y = C.GROUND - this.h;
      this.vy = 0;
      this.onGround = true;
      if (this.state === C.FIGHTER_STATES.JUMP) {
        this.state = C.FIGHTER_STATES.IDLE;
      }
    } else {
      this.onGround = false;
    }

    // canvas grenzen
    if (this.x < 0) this.x = 0;
    if (this.x + this.w > C.W) this.x = C.W - this.w;
  }

  takeDamage(dmg) {
    if (this.state === C.FIGHTER_STATES.DEAD) return;
    this.hp = Math.max(0, this.hp - dmg);
    this.hurtFlash = 8;
    if (this.hp <= 0) {
      this.hp = 0;
      this.state = C.FIGHTER_STATES.DEAD;
      this.stateTimer = 0;
      this.dead = true;
      this.vx = 0;
    } else {
      this.state = C.FIGHTER_STATES.HURT;
      this.stateTimer = 0;
    }
  }

  isAttackHitting(other) {
    if (!this.hitbox) return false;
    const hb = this.hitbox;
    return (
      hb.x < other.x + other.w &&
      hb.x + hb.w > other.x &&
      hb.y < other.y + other.h &&
      hb.y + hb.h > other.y
    );
  }

  drawHurtOverlay(ctx) {
    if (this.hurtFlash > 0) {
      ctx.fillStyle = `rgba(255,50,50,${this.hurtFlash / 8 * 0.5})`;
      ctx.fillRect(this.x, this.y, this.w, this.h);
      this.hurtFlash--;
    }
  }

  // Debug hitbox (optioneel uitzetten)
  drawHitbox(ctx) {
    if (this.hitbox) {
      ctx.strokeStyle = 'rgba(255,255,0,0.4)';
      ctx.strokeRect(this.hitbox.x, this.hitbox.y, this.hitbox.w, this.hitbox.h);
    }
  }
}
