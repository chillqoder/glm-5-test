const Pipes = {
    pipes: [],
    lastSpawnTime: 0,
    nextSpawnInterval: CONFIG.PIPE_SPAWN_INTERVAL,
    
    reset: function() {
        this.pipes = [];
        this.lastSpawnTime = 0;
        this.nextSpawnInterval = CONFIG.PIPE_SPAWN_INTERVAL;
    },
    
    spawn: function() {
        const minGapY = 80;
        const maxGapY = CONFIG.GAME_HEIGHT - CONFIG.GROUND_HEIGHT - CONFIG.PIPE_GAP - 80;
        const gapY = minGapY + Math.random() * (maxGapY - minGapY);
        
        this.pipes.push({
            x: CONFIG.GAME_WIDTH,
            gapY: gapY,
            gapHeight: CONFIG.PIPE_GAP,
            width: CONFIG.PIPE_WIDTH,
            scored: false
        });
    },
    
    update: function(deltaTime, currentTime) {
        if (currentTime - this.lastSpawnTime >= this.nextSpawnInterval) {
            this.spawn();
            this.lastSpawnTime = currentTime;
        }
        
        for (let i = this.pipes.length - 1; i >= 0; i--) {
            this.pipes[i].x -= CONFIG.PIPE_SPEED * deltaTime;
            
            if (this.pipes[i].x + this.pipes[i].width < 0) {
                this.pipes.splice(i, 1);
            }
        }
    },
    
    checkScore: function(bird) {
        let scored = false;
        
        for (const pipe of this.pipes) {
            if (!pipe.scored && pipe.x + pipe.width < bird.x) {
                pipe.scored = true;
                scored = true;
            }
        }
        
        return scored;
    },
    
    render: function(ctx) {
        for (const pipe of this.pipes) {
            this.renderPipe(ctx, pipe);
        }
    },
    
    renderPipe: function(ctx, pipe) {
        const topPipeHeight = pipe.gapY;
        const bottomPipeY = pipe.gapY + pipe.gapHeight;
        const bottomPipeHeight = CONFIG.GAME_HEIGHT - bottomPipeY - CONFIG.GROUND_HEIGHT;
        
        ctx.fillStyle = CONFIG.COLORS.PIPE;
        ctx.fillRect(pipe.x, 0, pipe.width, topPipeHeight);
        ctx.fillRect(pipe.x, bottomPipeY, pipe.width, bottomPipeHeight);
        
        ctx.fillStyle = CONFIG.COLORS.PIPE_DARK;
        ctx.fillRect(pipe.x + 5, 0, pipe.width - 10, topPipeHeight);
        ctx.fillRect(pipe.x + 5, bottomPipeY, pipe.width - 10, bottomPipeHeight);
        
        ctx.fillStyle = CONFIG.COLORS.PIPE;
        ctx.fillRect(pipe.x - 5, topPipeHeight - 30, pipe.width + 10, 30);
        ctx.fillRect(pipe.x - 5, bottomPipeY, pipe.width + 10, 30);
        
        ctx.strokeStyle = CONFIG.COLORS.PIPE_BORDER;
        ctx.lineWidth = 3;
        ctx.strokeRect(pipe.x, 0, pipe.width, topPipeHeight);
        ctx.strokeRect(pipe.x, bottomPipeY, pipe.width, bottomPipeHeight);
    }
};
