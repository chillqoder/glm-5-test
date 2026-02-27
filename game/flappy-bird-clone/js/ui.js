const UI = {
    score: 0,
    highScore: parseInt(localStorage.getItem('flappyHighScore')) || 0,
    
    reset: function() {
        this.score = 0;
    },
    
    addScore: function() {
        this.score++;
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('flappyHighScore', this.highScore);
        }
    },
    
    renderBackground: function(ctx) {
        ctx.fillStyle = CONFIG.COLORS.SKY;
        ctx.fillRect(0, 0, CONFIG.GAME_WIDTH, CONFIG.GAME_HEIGHT);
    },
    
    renderGround: function(ctx) {
        const groundY = CONFIG.GAME_HEIGHT - CONFIG.GROUND_HEIGHT;
        
        ctx.fillStyle = CONFIG.COLORS.GROUND;
        ctx.fillRect(0, groundY, CONFIG.GAME_WIDTH, CONFIG.GROUND_HEIGHT);
        
        ctx.fillStyle = CONFIG.COLORS.GROUND_DARK;
        ctx.fillRect(0, groundY, CONFIG.GAME_WIDTH, 10);
    },
    
    renderScore: function(ctx) {
        ctx.save();
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        
        ctx.fillStyle = CONFIG.COLORS.TEXT_SHADOW;
        ctx.fillText(this.score.toString(), CONFIG.GAME_WIDTH / 2 + 2, 42);
        
        ctx.fillStyle = CONFIG.COLORS.TEXT;
        ctx.fillText(this.score.toString(), CONFIG.GAME_WIDTH / 2, 40);
        
        ctx.restore();
    },
    
    renderStartScreen: function(ctx) {
        ctx.save();
        
        ctx.font = 'bold 36px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        ctx.fillStyle = CONFIG.COLORS.TEXT_SHADOW;
        ctx.fillText('Flappy Bird', CONFIG.GAME_WIDTH / 2 + 2, CONFIG.GAME_HEIGHT / 2 - 82);
        
        ctx.fillStyle = CONFIG.COLORS.TEXT;
        ctx.fillText('Flappy Bird', CONFIG.GAME_WIDTH / 2, CONFIG.GAME_HEIGHT / 2 - 80);
        
        ctx.font = '24px Arial';
        ctx.fillStyle = CONFIG.COLORS.TEXT;
        ctx.fillText('Нажмите чтобы начать', CONFIG.GAME_WIDTH / 2, CONFIG.GAME_HEIGHT / 2);
        
        ctx.font = '18px Arial';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.fillText('Лучший счёт: ' + this.highScore, CONFIG.GAME_WIDTH / 2, CONFIG.GAME_HEIGHT / 2 + 50);
        
        ctx.restore();
    },
    
    renderGameOver: function(ctx) {
        ctx.save();
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, CONFIG.GAME_WIDTH, CONFIG.GAME_HEIGHT);
        
        ctx.font = 'bold 42px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        ctx.fillStyle = CONFIG.COLORS.TEXT;
        ctx.fillText('Игра окончена', CONFIG.GAME_WIDTH / 2, CONFIG.GAME_HEIGHT / 2 - 80);
        
        ctx.font = 'bold 32px Arial';
        ctx.fillText('Счёт: ' + this.score, CONFIG.GAME_WIDTH / 2, CONFIG.GAME_HEIGHT / 2 - 20);
        
        ctx.font = '24px Arial';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.fillText('Лучший: ' + this.highScore, CONFIG.GAME_WIDTH / 2, CONFIG.GAME_HEIGHT / 2 + 30);
        
        ctx.font = '22px Arial';
        ctx.fillStyle = CONFIG.COLORS.TEXT;
        ctx.fillText('Нажмите для рестарта', CONFIG.GAME_WIDTH / 2, CONFIG.GAME_HEIGHT / 2 + 90);
        
        ctx.restore();
    }
};
