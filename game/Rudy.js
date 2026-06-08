class Rudy extends Fighter {
  constructor(x, y) {
    super(x, y, C.RUDY.W * C.SCALE, C.RUDY.H * C.SCALE, C.RUDY.HP, false);
    this.aiTimer = 0;
    this.aiAction = 'walk';
    this.attackHit = false;
    this.attackDmg = 0;
    this.chargeDir = 0;
    this.roarTimer = 0;
    this.spriteCache = {};
  }

  update(dt, opponent) {
    this.stateTimer += dt * 1000;
    this.aiTimer += dt * 1000;

    if (this.state === C.FIGHTER_STATES.DEAD) {
      this.applyGravity(dt);
      this.applyPhysics();
      return;
    }

    const fs = C.FIGHTER_STATES;

    // Attack state
    if (this.state === fs.ATTACK) {
      if (this.aiAction === 'charge') {
        this.x += this.chargeDir * C.RUDY.CHARGE_SPEED;
        this.x = Math.max(0, Math.min(C.W - this.w, this.x));
      }
      this._updateAttackHitbox(opponent);
      if (this.stateTimer >= C.RUDY.ATTACK_DURATION) {
        this.state = fs.IDLE;
        this.hitbox = null;
        this.attackHit = false;
      }
      this.applyGravity(dt);
      this.applyPhysics();
      return;
    }

    if (this.state === fs.HURT) {
      if (this.stateTimer >= C.RUDY.HURT_DURATION) {
        this.state = fs.IDLE;
      }
      this.applyGravity(dt);
      this.applyPhysics();
      return;
    }

    if (this.state === fs.ROAR) {
      this.roarTimer -= dt * 1000;
      if (this.roarTimer <= 0) {
        this.state = fs.IDLE;
      }
      this.applyGravity(dt);
      this.applyPhysics();
      return;
    }

    // AI beslissing elke interval
    if (this.aiTimer >= C.RUDY.AI_INTERVAL) {
      this.aiTimer = 0;
      this._decideAction(opponent);
    }

    // Richting bijhouden (gezicht naar opponent)
    this.facingRight = opponent.cx > this.cx;

    // AI uitvoeren
    const dist = Math.abs(this.cx - opponent.cx);

    if (this.aiAction === 'walk') {
      const dir = opponent.cx < this.cx ? -1 : 1;
      this.vx = dir * C.RUDY.SPEED;
      this.state = fs.WALK;
    } else if (this.aiAction === 'bite' || this.aiAction === 'sweep') {
      this._startAttack();
    } else if (this.aiAction === 'charge') {
      this._startCharge(opponent);
    } else {
      this.vx = 0;
      this.state = fs.IDLE;
    }

    this.applyGravity(dt);
    this.applyPhysics();
  }

  _decideAction(opponent) {
    const dist = Math.abs(this.cx - opponent.cx);
    const rand = Math.random();

    if (rand < C.RUDY.CHARGE_CHANCE) {
      this.aiAction = 'charge';
    } else if (rand < C.RUDY.CHARGE_CHANCE + C.RUDY.ROAR_CHANCE) {
      this.aiAction = 'roar';
      this.state = C.FIGHTER_STATES.ROAR;
      this.roarTimer = 700;
      this.stateTimer = 0;
      this.vx = 0;
    } else if (dist < 140) {
      this.aiAction = 'bite';
    } else if (dist < 220) {
      this.aiAction = 'sweep';
    } else {
      this.aiAction = 'walk';
    }
  }

  _startAttack() {
    this.state = C.FIGHTER_STATES.ATTACK;
    this.stateTimer = 0;
    this.attackHit = false;
    this.attackDmg = this.aiAction === 'bite' ? C.RUDY.BITE_DMG : C.RUDY.SWEEP_DMG;
    this.vx = 0;
  }

  _startCharge(opponent) {
    this.state = C.FIGHTER_STATES.ATTACK;
    this.stateTimer = 0;
    this.attackHit = false;
    this.attackDmg = C.RUDY.CHARGE_DMG;
    this.chargeDir = opponent.cx < this.cx ? -1 : 1;
  }

  _updateAttackHitbox(opponent) {
    if (this.attackHit) { this.hitbox = null; return; }

    let reach, offsetX;
    if (this.aiAction === 'sweep') {
      reach = 100;
      offsetX = this.facingRight ? this.x + this.w : this.x - reach;
    } else if (this.aiAction === 'charge') {
      reach = 60;
      offsetX = this.chargeDir > 0 ? this.x + this.w : this.x - reach;
    } else {
      reach = 70;
      offsetX = this.facingRight ? this.x + this.w : this.x - reach;
    }

    this.hitbox = { x: offsetX, y: this.y + 20, w: reach, h: 40 };

    if (this.isAttackHitting(opponent) && !opponent.dead) {
      let dmg = this.attackDmg;
      if (opponent.isBlocking && opponent.isBlocking()) dmg = Math.round(dmg * 0.3);
      opponent.takeDamage(dmg);
      this.attackHit = true;
      this.hitbox = null;
    }
  }

  _getSprite() {
    const s = this.state;
    const key = (s === C.FIGHTER_STATES.ATTACK || s === C.FIGHTER_STATES.ROAR) ? 'attack' : 'idle';
    if (!this.spriteCache[key]) {
      this.spriteCache[key] = buildRudySprite(key);
    }
    return this.spriteCache[key];
  }

  draw(ctx) {
    const S = C.SCALE;
    const sprite = this._getSprite();
    const flipX = !this.facingRight;
    drawSprite(ctx, sprite, this.x, this.y, S, flipX);
    this.drawHurtOverlay(ctx);

    // roar effect
    if (this.state === C.FIGHTER_STATES.ROAR) {
      ctx.save();
      ctx.globalAlpha = 0.6;
      ctx.fillStyle = '#ff880044';
      ctx.beginPath();
      ctx.arc(this.cx, this.y + this.h * 0.4, 60 + Math.random() * 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#ff8800';
      ctx.font = 'bold 22px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('GROARRR!', this.cx, this.y - 10);
      ctx.restore();
    }
  }
}
