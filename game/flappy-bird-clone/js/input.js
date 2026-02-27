const Input = {
    isFlap: false,
    listenersAttached: false,
    
    init: function() {
        if (this.listenersAttached) return;
        this.listenersAttached = true;
        
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' && !e.repeat) {
                e.preventDefault();
                this.isFlap = true;
            }
        });
        
        document.addEventListener('mousedown', (e) => {
            e.preventDefault();
            this.isFlap = true;
        });
        
        document.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.isFlap = true;
        }, { passive: false });
    },
    
    consumeFlap: function() {
        const wasFlap = this.isFlap;
        this.isFlap = false;
        return wasFlap;
    },
    
    reset: function() {
        this.isFlap = false;
    }
};
