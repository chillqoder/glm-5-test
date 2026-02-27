const Collision = {
    checkAABB: function(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    },
    
    checkBirdPipeCollision: function(bird, pipe) {
        const birdRect = {
            x: bird.x + 4,
            y: bird.y + 4,
            width: bird.width - 8,
            height: bird.height - 8
        };
        
        const topPipeRect = {
            x: pipe.x,
            y: 0,
            width: pipe.width,
            height: pipe.gapY
        };
        
        const bottomPipeRect = {
            x: pipe.x,
            y: pipe.gapY + pipe.gapHeight,
            width: pipe.width,
            height: CONFIG.GAME_HEIGHT - pipe.gapY - pipe.gapHeight - CONFIG.GROUND_HEIGHT
        };
        
        return this.checkAABB(birdRect, topPipeRect) || 
               this.checkAABB(birdRect, bottomPipeRect);
    },
    
    checkGroundCollision: function(bird) {
        return bird.y + bird.height >= CONFIG.GAME_HEIGHT - CONFIG.GROUND_HEIGHT;
    },
    
    checkCeilingCollision: function(bird) {
        return bird.y <= 0;
    }
};
