const Game = {
    canvas: null,
    ctx: null,
    state: CONFIG.GameState.START,
    lastTime: 0,
    animationId: null,
    
    init: function() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
        
        Input.init();
        
        this.lastTime = performance.now();
        this.loop();
    },
    
    resizeCanvas: function() {
        const container = document.getElementById('game-container');
        const containerWidth = container.clientWidth;
        const containerHeight = container.clientHeight;
        
        const gameRatio = CONFIG.GAME_WIDTH / CONFIG.GAME_HEIGHT;
        const containerRatio = containerWidth / containerHeight;
        
        let canvasWidth, canvasHeight;
        
        if (containerRatio > gameRatio) {
            canvasHeight = containerHeight;
            canvasWidth = canvasHeight * gameRatio;
        } else {
            canvasWidth = containerWidth;
            canvasHeight = canvasWidth / gameRatio;
        }
        
        this.canvas.style.width = canvasWidth + 'px';
        this.canvas.style.height = canvasHeight + 'px';
        this.canvas.width = CONFIG.GAME_WIDTH;
        this.canvas.height = CONFIG.GAME_HEIGHT;
    },
    
    loop: function(currentTime) {
        const deltaTime = Math.min((currentTime - this.lastTime) / 1000, 0.1);
        this.lastTime = currentTime;
        
        this.update(deltaTime, currentTime);
        this.render();
        
        this.animationId = requestAnimationFrame((t) => this.loop(t));
    },
    
    update: function(deltaTime, currentTime) {
        const flap = Input.consumeFlap();
        
        switch (this.state) {
            case CONFIG.GameState.START:
                if (flap) {
                    this.startGame();
                }
                break;
                
            case CONFIG.GameState.PLAYING:
                if (flap) {
                    Player.flap();
                }
                
                Player.update(deltaTime);
                Pipes.update(deltaTime, currentTime);
                
                if (Pipes.checkScore(Player)) {
                    UI.addScore();
                }
                
                if (this.checkCollisions()) {
                    this.gameOver();
                }
                break;
                
            case CONFIG.GameState.GAME_OVER:
                if (flap) {
                    this.restart();
                }
                break;
        }
    },
    
    checkCollisions: function() {
        if (Collision.checkGroundCollision(Player) || Collision.checkCeilingCollision(Player)) {
            return true;
        }
        
        for (const pipe of Pipes.pipes) {
            if (Collision.checkBirdPipeCollision(Player, pipe)) {
                return true;
            }
        }
        
        return false;
    },
    
    startGame: function() {
        this.state = CONFIG.GameState.PLAYING;
        Player.reset();
        Pipes.reset();
        UI.reset();
        Player.flap();
    },
    
    gameOver: function() {
        this.state = CONFIG.GameState.GAME_OVER;
    },
    
    restart: function() {
        this.state = CONFIG.GameState.PLAYING;
        Player.reset();
        Pipes.reset();
        UI.reset();
        Input.reset();
        Player.flap();
    },
    
    render: function() {
        UI.renderBackground(this.ctx);
        Pipes.render(this.ctx);
        UI.renderGround(this.ctx);
        Player.render(this.ctx);
        
        switch (this.state) {
            case CONFIG.GameState.START:
                UI.renderStartScreen(this.ctx);
                break;
            case CONFIG.GameState.PLAYING:
                UI.renderScore(this.ctx);
                break;
            case CONFIG.GameState.GAME_OVER:
                UI.renderScore(this.ctx);
                UI.renderGameOver(this.ctx);
                break;
        }
    }
};
