const Player = {
    x: CONFIG.BIRD_X,
    y: CONFIG.GAME_HEIGHT / 2,
    width: CONFIG.BIRD_WIDTH,
    height: CONFIG.BIRD_HEIGHT,
    velocityY: 0,
    rotation: 0,
    
    reset: function() {
        this.x = CONFIG.BIRD_X;
        this.y = CONFIG.GAME_HEIGHT / 2;
        this.velocityY = 0;
        this.rotation = 0;
    },
    
    flap: function() {
        this.velocityY = CONFIG.FLAP_IMPULSE;
    },
    
    update: function(deltaTime) {
        this.velocityY += CONFIG.GRAVITY * deltaTime;
        this.velocityY = Math.max(-CONFIG.MAX_VELOCITY_Y, Math.min(CONFIG.MAX_VELOCITY_Y, this.velocityY));
        this.y += this.velocityY * deltaTime;
        
        const targetRotation = Math.min(Math.max(this.velocityY * 0.1, -30), 90);
        this.rotation += (targetRotation - this.rotation) * 10 * deltaTime;
    },
    
    getBounds: function() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    },
    
    render: function(ctx) {
        ctx.save();
        ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
        ctx.rotate(this.rotation * Math.PI / 180);
        
        ctx.fillStyle = CONFIG.COLORS.BIRD_BODY;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.width / 2, this.height / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = CONFIG.COLORS.BIRD_WING;
        ctx.beginPath();
        ctx.ellipse(-5, 5, 10, 6, -0.3, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = CONFIG.COLORS.BIRD_EYE;
        ctx.beginPath();
        ctx.arc(10, -5, 7, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = CONFIG.COLORS.BIRD_PUPIL;
        ctx.beginPath();
        ctx.arc(12, -5, 3, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = CONFIG.COLORS.BIRD_BEAK;
        ctx.beginPath();
        ctx.moveTo(15, 2);
        ctx.lineTo(25, 5);
        ctx.lineTo(15, 8);
        ctx.closePath();
        ctx.fill();
        
        ctx.restore();
    }
};
