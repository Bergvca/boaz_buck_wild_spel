class Buck extends Fighter {
  constructor(x, y) {
    super(x, y, C.BUCK.W * C.SCALE, C.BUCK.H * C.SCALE, C.BUCK.HP, true);
    this.specialCooldown = 0;
    this.specialFlash = 0;
    this.slashFlash = 0;
    this.slashX = 0;
    this.slashY = 0;
    this.attackHit = false;
    this.attackDmg = 0;
    this.isCharging = false;
  }

  update(dt, opponent) {
    this.stateTimer += dt * 1000;
    this.specialCooldown = Math.max(0, this.specialCooldown - dt * 1000);

    if (this.state === C.FIGHTER_STATES.DEAD) {
      this.applyGravity(dt);
      this.applyPhysics();
      return;
    }

    const fs = C.FIGHTER_STATES;

    // Attack/hurt states: wacht tot timer klaar
    if (this.state === fs.ATTACK) {
      if (this.isCharging) {
        this.x += (this.facingRight ? C.BUCK.SPEED * 3 : -C.BUCK.SPEED * 3);
        this.x = Math.max(0, Math.min(C.W - this.w, this.x));
      }
      this._updateAttackHitbox(opponent);
      if (this.stateTimer >= C.BUCK.ATTACK_DURATION) {
        this.state = fs.IDLE;
        this.hitbox = null;
        this.attackHit = false;
        this.isCharging = false;
      }
      this.applyGravity(dt);
      this.applyPhysics();
      this.specialFlash = Math.max(0, this.specialFlash - dt * 1000);
      return;
    }

    if (this.state === fs.HURT) {
      if (this.stateTimer >= C.BUCK.HURT_DURATION) {
        this.state = fs.IDLE;
      }
      this.applyGravity(dt);
      this.applyPhysics();
      return;
    }

    // Invoer
    const movLeft  = Input.isDown('ArrowLeft');
    const movRight = Input.isDown('ArrowRight');
    const jumping  = Input.wasPressed('ArrowUp');
    const blocking = Input.isDown('ArrowDown') || Input.isDown('KeyS');
    const lightAtk = Input.wasPressed('KeyZ') || Input.wasPressed('Space');
    const heavyAtk = Input.wasPressed('KeyX');
    const special  = Input.wasPressed('KeyA');

    if (blocking && this.onGround) {
      this.state = fs.BLOCK;
      this.vx = 0;
      this.applyGravity(dt);
      this.applyPhysics();
      this.specialFlash = Math.max(0, this.specialFlash - dt * 1000);
      return;
    }

    if (lightAtk) { this._startAttack(C.BUCK.LIGHT_DMG, false); return; }
    if (heavyAtk) { this._startAttack(C.BUCK.HEAVY_DMG, false); return; }
    if (special && this.specialCooldown <= 0) {
      this._startAttack(C.BUCK.SPECIAL_DMG, true);
      return;
    }

    if (jumping && this.onGround) {
      this.vy = C.BUCK.JUMP;
      this.onGround = false;
      this.state = fs.JUMP;
    }

    this.vx = 0;
    if (movLeft)  { this.vx = -C.BUCK.SPEED; this.facingRight = false; }
    if (movRight) { this.vx =  C.BUCK.SPEED;  this.facingRight = true; }

    if (this.vx !== 0 && this.onGround) this.state = fs.WALK;
    else if (this.onGround) this.state = fs.IDLE;
    else this.state = fs.JUMP;

    this.applyGravity(dt);
    this.applyPhysics();
    this.specialFlash = Math.max(0, this.specialFlash - dt * 1000);
  }

  _startAttack(dmg, isSpecial) {
    this.state = C.FIGHTER_STATES.ATTACK;
    this.stateTimer = 0;
    this.attackDmg = dmg;
    this.attackHit = false;
    this.isCharging = isSpecial;
    if (isSpecial) {
      this.specialCooldown = C.BUCK.SPECIAL_COOLDOWN;
      this.specialFlash = 1500;
    }
  }

  _updateAttackHitbox(opponent) {
    if (this.attackHit) { this.hitbox = null; return; }
    const reach = this.isCharging
      ? C.BUCK.SPECIAL_REACH
      : (this.attackDmg === C.BUCK.HEAVY_DMG ? C.BUCK.HEAVY_REACH : C.BUCK.LIGHT_REACH);
    const hx = this.facingRight ? this.x + this.w : this.x - reach;
    this.hitbox = { x: hx, y: this.y + 10, w: reach, h: 50 };
    if (this.isAttackHitting(opponent) && !opponent.dead) {
      let dmg = this.attackDmg;
      if (opponent.state === C.FIGHTER_STATES.BLOCK) dmg = Math.round(dmg * C.BUCK.BLOCK_REDUCTION);
      opponent.takeDamage(dmg);
      this.attackHit = true;
      this.slashFlash = 6;
      this.slashX = this.facingRight ? this.x + this.w + 20 : this.x - 30;
      this.slashY = this.y + this.h * 0.4;
      this.hitbox = null;
    }
  }

  isBlocking() { return this.state === C.FIGHTER_STATES.BLOCK; }

  draw(ctx) {
    const S = C.SCALE;
    const sprite = (this.state === C.FIGHTER_STATES.ATTACK) ? BUCK_ATTACK : BUCK_IDLE_0;
    const flipX = !this.facingRight;
    drawSprite(ctx, sprite, this.x, this.y, S, flipX);
    this.drawHurtOverlay(ctx);

    // blokkeer-schild effect
    if (this.state === C.FIGHTER_STATES.BLOCK) {
      ctx.fillStyle = 'rgba(100,180,255,0.35)';
      ctx.fillRect(this.x, this.y, this.w, this.h);
    }

    // slash effect bij raak
    if (this.slashFlash > 0) {
      const a = this.slashFlash / 6;
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = this.isCharging ? '#ffdd00' : '#ffffff';
      ctx.font = `bold ${this.isCharging ? 28 : 20}px monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(this.isCharging ? '★ RAAK! ★' : 'RAAK!', this.slashX, this.slashY);
      ctx.restore();
      this.slashFlash--;
    }

    // speciale aanval tekst
    if (this.specialFlash > 0) {
      const alpha = Math.min(1, this.specialFlash / 400);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#ffdd00';
      ctx.font = 'bold 18px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('BUCK WILD!', this.x + this.w / 2, this.y - 10);
      ctx.restore();
    }
  }
}
