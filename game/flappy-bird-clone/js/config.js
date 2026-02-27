const CONFIG = {
    GAME_WIDTH: 360,
    GAME_HEIGHT: 640,
    
    GRAVITY: 1200,
    FLAP_IMPULSE: -380,
    MAX_VELOCITY_Y: 600,
    
    PIPE_WIDTH: 60,
    PIPE_GAP: 160,
    PIPE_SPEED: 180,
    PIPE_SPAWN_INTERVAL: 1800,
    
    BIRD_WIDTH: 40,
    BIRD_HEIGHT: 30,
    BIRD_X: 80,
    
    GROUND_HEIGHT: 80,
    
    COLORS: {
        SKY: '#70c5ce',
        GROUND: '#ded895',
        GROUND_DARK: '#c4b045',
        PIPE: '#73bf2e',
        PIPE_DARK: '#558b22',
        PIPE_BORDER: '#4a7a1e',
        BIRD_BODY: '#f7dc6f',
        BIRD_WING: '#f0b429',
        BIRD_BEAK: '#e67e22',
        BIRD_EYE: '#000000',
        BIRD_PUPIL: '#ffffff',
        TEXT: '#ffffff',
        TEXT_SHADOW: '#000000'
    },
    
    GameState: {
        START: 'START',
        PLAYING: 'PLAYING',
        GAME_OVER: 'GAME_OVER'
    }
};
