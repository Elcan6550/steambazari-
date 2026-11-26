/**
 * SPOTLIGHT ANNOUNCEMENTS & SOUNDTRACK CONTROLLER
 * (Call of Duty: Modern Warfare & EA SPORTS FC 27)
 * SteamStore
 */

(function(window) {
    'use strict';

    /* ==========================================================
       EA SPORTS FC 27 MANAGER
       ========================================================== */
    var Fc27Manager = {
        modalEl: null,
        isOpen: false,
        soundtrackAudio: null,
        isPlaying: false,

        init: function() {
            var self = this;
            this.modalEl = document.getElementById('fc27ModalOverlay');
            this.initSoundtrack();

            if (this.modalEl) {
                this.modalEl.addEventListener('click', function(e) {
                    if (e.target === self.modalEl) {
                        self.close();
                    }
                });
            }

            window.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && self.isOpen) {
                    self.close();
                }
            });

            this.initHoverSound();
        },

        initSoundtrack: function() {
            var audio = document.getElementById('game-soundtrack');
            if (!audio) {
                audio = document.createElement('audio');
                audio.id = 'game-soundtrack';
                audio.preload = 'auto';
                audio.style.display = 'none';
                document.body.appendChild(audio);
            }
            this.soundtrackAudio = audio;
        },

        initHoverSound: function() {
            var self = this;
            var banner = document.getElementById('fc27InpageBanner');
            if (banner) {
                var hoverTimer = null;
                banner.addEventListener('mouseenter', function() {
                    clearTimeout(hoverTimer);
                    hoverTimer = setTimeout(function() {
                        var modal = document.querySelector('.game-info-modal.active') || 
                                    document.querySelector('.fc27-modal-overlay.active') ||
                                    document.querySelector('.cod-modal-overlay.active') ||
                                    document.querySelector('.phantom-modal-overlay.active');
                        if (!modal) {
                            self.playSoundtrack();
                        }
                    }, 60);
                });

                banner.addEventListener('mouseleave', function() {
                    clearTimeout(hoverTimer);
                    var modal = document.querySelector('.game-info-modal.active') || 
                                document.querySelector('.fc27-modal-overlay.active') ||
                                document.querySelector('.cod-modal-overlay.active') ||
                                document.querySelector('.phantom-modal-overlay.active');
                    if (!modal) {
                        self.stopSoundtrack();
                    }
                });
            }
        },

        playSoundtrack: function() {
            if (window.Gta6Manager && window.Gta6Manager.isPlaying) {
                window.Gta6Manager.stopSoundtrack();
            }
            if (window.Fm27Manager && window.Fm27Manager.isPlaying) {
                window.Fm27Manager.stopSoundtrack();
            }
            if (window.CodManager && window.CodManager.isPlaying) {
                window.CodManager.stopSoundtrack();
            }
            if (window.PhantomManager && window.PhantomManager.isPlaying) {
                window.PhantomManager.stopSoundtrack();
            }

            var audio = this.soundtrackAudio || document.getElementById('game-soundtrack');
            if (!audio) {
                this.initSoundtrack();
                audio = this.soundtrackAudio;
            }
            var self = this;
            try {
                var currentSrc = decodeURIComponent(audio.getAttribute('src') || '');
                if (!currentSrc.includes('fc27_soundtrack.mp3')) {
                    audio.src = 'fc27_soundtrack.mp3';
                }
                audio.muted = false;
                audio.volume = 0.5;
                var playPromise = audio.play();
                if (playPromise !== undefined) {
                    playPromise.then(function() {
                        self.isPlaying = true;
                        self.updateUI();
                    }).catch(function(err) {
                        self.isPlaying = false;
                        self.updateUI();
                    });
                }
            } catch(e) {}
        },

        stopSoundtrack: function() {
            var audio = this.soundtrackAudio || document.getElementById('game-soundtrack');
            if (audio) {
                try {
                    var currentSrc = decodeURIComponent(audio.getAttribute('src') || '');
                    if (currentSrc.includes('fc27_soundtrack.mp3')) {
                        audio.pause();
                        audio.currentTime = 0;
                    }
                } catch(e) {}
            }
            this.isPlaying = false;
            this.updateUI();
        },

        toggleSound: function() {
            if (this.isPlaying) {
                this.stopSoundtrack();
            } else {
                this.playSoundtrack();
            }
        },

        updateUI: function() {
            var inpageBar = document.getElementById('fc27InpageSoundBar');
            var inpageBtn = document.getElementById('fc27InpagePlayBtn');
            var modalSoundBtn = document.getElementById('fc27SoundBtn');

            if (this.isPlaying) {
                if (inpageBar) inpageBar.classList.add('playing');
                if (inpageBtn) inpageBtn.innerHTML = '<i class="fas fa-pause"></i> <span>Durdur</span>';
                if (modalSoundBtn) modalSoundBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
            } else {
                if (inpageBar) inpageBar.classList.remove('playing');
                if (inpageBtn) inpageBtn.innerHTML = '<i class="fas fa-play"></i> <span>Dinlə</span>';
                if (modalSoundBtn) modalSoundBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
            }
        },

        open: function() {
            if (!this.modalEl) {
                this.modalEl = document.getElementById('fc27ModalOverlay');
            }
            if (!this.modalEl) return;

            this.modalEl.classList.add('active');
            this.isOpen = true;
            document.body.style.overflow = 'hidden';

            this.playSoundtrack();

            try {
                var s = document.getElementById('clickSound');
                if (s) { s.currentTime = 0; s.volume = 0.3; s.play().catch(function(){}); }
            } catch(e) {}
        },

        close: function() {
            if (!this.modalEl) return;
            this.modalEl.classList.remove('active');
            this.isOpen = false;
            document.body.style.overflow = '';
            this.stopSoundtrack();
        },

        addToCart: function() {
            if (typeof window.sebeteElaveEt === 'function') {
                window._cartCurrentItem = {
                    title: 'EA SPORTS FC 27 Standard Edition',
                    price: 9.99,
                    img: 'sekiller/fc27.jpg'
                };
                window.sebeteElaveEt();
                if (this.isOpen) this.close();
            } else {
                window.open('https://wa.me/994559308887?text=Salam!%20SteamStore-dan%20yeni%20%C3%A7%C4%B1xan%20EA%20SPORTS%20FC%2027%20Standard%20Edition%20(9,99%20AZN)%20sifari%C5%9F%20etm%C9%99k%20ist%C9%99yir%C9%99m.', '_blank');
                if (this.isOpen) this.close();
            }
        }
    };

    /* ==========================================================
       CALL OF DUTY: MODERN WARFARE MANAGER
       ========================================================== */
    var CodManager = {
        modalEl: null,
        isOpen: false,
        soundtrackAudio: null,
        isPlaying: false,

        init: function() {
            var self = this;
            this.modalEl = document.getElementById('codModalOverlay');
            this.initSoundtrack();

            if (this.modalEl) {
                this.modalEl.addEventListener('click', function(e) {
                    if (e.target === self.modalEl) {
                        self.close();
                    }
                });
            }

            window.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && self.isOpen) {
                    self.close();
                }
            });

            this.initHoverSound();
        },

        initSoundtrack: function() {
            var audio = document.getElementById('game-soundtrack');
            if (!audio) {
                audio = document.createElement('audio');
                audio.id = 'game-soundtrack';
                audio.preload = 'auto';
                audio.style.display = 'none';
                document.body.appendChild(audio);
            }
            this.soundtrackAudio = audio;
        },

        initHoverSound: function() {
            var self = this;
            var banner = document.getElementById('codInpageBanner');
            if (banner) {
                var hoverTimer = null;
                banner.addEventListener('mouseenter', function() {
                    clearTimeout(hoverTimer);
                    hoverTimer = setTimeout(function() {
                        var modal = document.querySelector('.game-info-modal.active') || 
                                    document.querySelector('.fc27-modal-overlay.active') ||
                                    document.querySelector('.cod-modal-overlay.active') ||
                                    document.querySelector('.phantom-modal-overlay.active');
                        if (!modal) {
                            self.playSoundtrack();
                        }
                    }, 60);
                });

                banner.addEventListener('mouseleave', function() {
                    clearTimeout(hoverTimer);
                    var modal = document.querySelector('.game-info-modal.active') || 
                                document.querySelector('.fc27-modal-overlay.active') ||
                                document.querySelector('.cod-modal-overlay.active') ||
                                document.querySelector('.phantom-modal-overlay.active');
                    if (!modal) {
                        self.stopSoundtrack();
                    }
                });
            }
        },

        playSoundtrack: function() {
            if (window.Gta6Manager && window.Gta6Manager.isPlaying) {
                window.Gta6Manager.stopSoundtrack();
            }
            if (window.Fm27Manager && window.Fm27Manager.isPlaying) {
                window.Fm27Manager.stopSoundtrack();
            }
            if (window.Fc27Manager && window.Fc27Manager.isPlaying) {
                window.Fc27Manager.stopSoundtrack();
            }
            if (window.PhantomManager && window.PhantomManager.isPlaying) {
                window.PhantomManager.stopSoundtrack();
            }

            var audio = this.soundtrackAudio || document.getElementById('game-soundtrack');
            if (!audio) {
                this.initSoundtrack();
                audio = this.soundtrackAudio;
            }
            var self = this;
            try {
                var currentSrc = decodeURIComponent(audio.getAttribute('src') || '');
                if (!currentSrc.includes('cod_spotlight_soundtrack.mp3')) {
                    audio.src = 'cod_spotlight_soundtrack.mp3';
                }
                audio.muted = false;
                audio.volume = 0.55;
                var playPromise = audio.play();
                if (playPromise !== undefined) {
                    playPromise.then(function() {
                        self.isPlaying = true;
                        self.updateUI();
                    }).catch(function(err) {
                        self.isPlaying = false;
                        self.updateUI();
                    });
                }
            } catch(e) {}
        },

        stopSoundtrack: function() {
            var audio = this.soundtrackAudio || document.getElementById('game-soundtrack');
            if (audio) {
                try {
                    var currentSrc = decodeURIComponent(audio.getAttribute('src') || '');
                    if (currentSrc.includes('cod_spotlight_soundtrack.mp3')) {
                        audio.pause();
                        audio.currentTime = 0;
                    }
                } catch(e) {}
            }
            this.isPlaying = false;
            this.updateUI();
        },

        toggleSound: function() {
            if (this.isPlaying) {
                this.stopSoundtrack();
            } else {
                this.playSoundtrack();
            }
        },

        updateUI: function() {
            var inpageBar = document.getElementById('codInpageSoundBar');
            var inpageBtn = document.getElementById('codInpagePlayBtn');
            var modalSoundBtn = document.getElementById('codSoundBtn');

            if (this.isPlaying) {
                if (inpageBar) inpageBar.classList.add('playing');
                if (inpageBtn) inpageBtn.innerHTML = '<i class="fas fa-pause"></i> <span>Durdur</span>';
                if (modalSoundBtn) modalSoundBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
            } else {
                if (inpageBar) inpageBar.classList.remove('playing');
                if (inpageBtn) inpageBtn.innerHTML = '<i class="fas fa-play"></i> <span>Dinlə</span>';
                if (modalSoundBtn) modalSoundBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
            }
        },

        open: function() {
            if (!this.modalEl) {
                this.modalEl = document.getElementById('codModalOverlay');
            }
            if (!this.modalEl) return;

            this.modalEl.classList.add('active');
            this.isOpen = true;
            document.body.style.overflow = 'hidden';

            this.playSoundtrack();

            try {
                var s = document.getElementById('clickSound');
                if (s) { s.currentTime = 0; s.volume = 0.3; s.play().catch(function(){}); }
            } catch(e) {}
        },

        close: function() {
            if (!this.modalEl) return;
            this.modalEl.classList.remove('active');
            this.isOpen = false;
            document.body.style.overflow = '';
            this.stopSoundtrack();
        },

        addToCart: function() {
            if (typeof window.sebeteElaveEt === 'function') {
                window._cartCurrentItem = {
                    title: 'Call of Duty: MW4',
                    price: 9.99,
                    img: 'sekiller/cod_mw_spotlight.jpg'
                };
                window.sebeteElaveEt();
                if (this.isOpen) this.close();
            } else {
                window.open('https://wa.me/994559308887?text=Salam!%20SteamStore-dan%20Call%20of%20Duty%20MW4%20(9,99%20AZN)%20sifari%C5%9F%20etm%C9%99k%20ist%C9%99yir%C9%99m.', '_blank');
                if (this.isOpen) this.close();
            }
        }
    };

    /* ==========================================================
       PHANTOM BLADE ZERO MANAGER
       ========================================================== */
    var PhantomManager = {
        modalEl: null,
        isOpen: false,
        soundtrackAudio: null,
        isPlaying: false,

        init: function() {
            var self = this;
            this.modalEl = document.getElementById('phantomModalOverlay');
            this.initSoundtrack();

            if (this.modalEl) {
                this.modalEl.addEventListener('click', function(e) {
                    if (e.target === self.modalEl) {
                        self.close();
                    }
                });
            }

            window.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && self.isOpen) {
                    self.close();
                }
            });

            this.initHoverSound();
        },

        initSoundtrack: function() {
            var audio = document.getElementById('game-soundtrack');
            if (!audio) {
                audio = document.createElement('audio');
                audio.id = 'game-soundtrack';
                audio.preload = 'auto';
                audio.style.display = 'none';
                document.body.appendChild(audio);
            }
            this.soundtrackAudio = audio;
        },

        initHoverSound: function() {
            var self = this;
            var banner = document.getElementById('phantomInpageBanner');
            if (banner) {
                var hoverTimer = null;
                banner.addEventListener('mouseenter', function() {
                    clearTimeout(hoverTimer);
                    hoverTimer = setTimeout(function() {
                        var modal = document.querySelector('.game-info-modal.active') || 
                                    document.querySelector('.fc27-modal-overlay.active') ||
                                    document.querySelector('.cod-modal-overlay.active') ||
                                    document.querySelector('.phantom-modal-overlay.active');
                        if (!modal) {
                            self.playSoundtrack();
                        }
                    }, 60);
                });

                banner.addEventListener('mouseleave', function() {
                    clearTimeout(hoverTimer);
                    var modal = document.querySelector('.game-info-modal.active') || 
                                document.querySelector('.fc27-modal-overlay.active') ||
                                document.querySelector('.cod-modal-overlay.active') ||
                                document.querySelector('.phantom-modal-overlay.active');
                    if (!modal) {
                        self.stopSoundtrack();
                    }
                });
            }
        },

        playSoundtrack: function() {
            if (window.Gta6Manager && window.Gta6Manager.isPlaying) {
                window.Gta6Manager.stopSoundtrack();
            }
            if (window.Fm27Manager && window.Fm27Manager.isPlaying) {
                window.Fm27Manager.stopSoundtrack();
            }
            if (window.CodManager && window.CodManager.isPlaying) {
                window.CodManager.stopSoundtrack();
            }
            if (window.Fc27Manager && window.Fc27Manager.isPlaying) {
                window.Fc27Manager.stopSoundtrack();
            }

            var audio = this.soundtrackAudio || document.getElementById('game-soundtrack');
            if (!audio) {
                this.initSoundtrack();
                audio = this.soundtrackAudio;
            }
            var self = this;
            try {
                var currentSrc = decodeURIComponent(audio.getAttribute('src') || '');
                if (!currentSrc.includes('phantom_soundtrack.mp3')) {
                    audio.src = 'phantom_soundtrack.mp3';
                    audio.load();
                }
                audio.muted = false;
                audio.volume = 0.55;
                var playPromise = audio.play();
                if (playPromise !== undefined) {
                    playPromise.then(function() {
                        self.isPlaying = true;
                        self.updateUI();
                    }).catch(function(err) {
                        console.warn('Phantom audio play failed:', err);
                        self.isPlaying = false;
                        self.updateUI();
                    });
                }
            } catch(e) {
                console.warn('Phantom audio exception:', e);
            }
        },

        stopSoundtrack: function() {
            var audio = this.soundtrackAudio || document.getElementById('game-soundtrack');
            if (audio) {
                try {
                    var currentSrc = decodeURIComponent(audio.getAttribute('src') || '');
                    if (currentSrc.includes('phantom_soundtrack.mp3')) {
                        audio.pause();
                        audio.currentTime = 0;
                    }
                } catch(e) {}
            }
            this.isPlaying = false;
            this.updateUI();
        },

        toggleSound: function() {
            if (this.isPlaying) {
                this.stopSoundtrack();
            } else {
                this.playSoundtrack();
            }
        },

        updateUI: function() {
            var inpageBar = document.getElementById('phantomInpageSoundBar');
            var inpageBtn = document.getElementById('phantomInpagePlayBtn');
            var modalSoundBtn = document.getElementById('phantomSoundBtn');

            if (this.isPlaying) {
                if (inpageBar) inpageBar.classList.add('playing');
                if (inpageBtn) inpageBtn.innerHTML = '<i class="fas fa-pause"></i> <span>Durdur</span>';
                if (modalSoundBtn) modalSoundBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
            } else {
                if (inpageBar) inpageBar.classList.remove('playing');
                if (inpageBtn) inpageBtn.innerHTML = '<i class="fas fa-play"></i> <span>Dinlə</span>';
                if (modalSoundBtn) modalSoundBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
            }
        },

        open: function() {
            if (!this.modalEl) {
                this.modalEl = document.getElementById('phantomModalOverlay');
            }
            if (!this.modalEl) return;

            this.modalEl.classList.add('active');
            this.isOpen = true;
            document.body.style.overflow = 'hidden';

            this.playSoundtrack();

            try {
                var s = document.getElementById('clickSound');
                if (s) { s.currentTime = 0; s.volume = 0.3; s.play().catch(function(){}); }
            } catch(e) {}
        },

        close: function() {
            if (!this.modalEl) return;
            this.modalEl.classList.remove('active');
            this.isOpen = false;
            document.body.style.overflow = '';
            this.stopSoundtrack();
        },

        addToCart: function() {
            if (typeof window.sebeteElaveEt === 'function') {
                window._cartCurrentItem = {
                    title: 'Phantom Blade Zero',
                    price: 11.99,
                    img: 'sekiller/phantom_blade_zero.jpg'
                };
                window.sebeteElaveEt();
                if (this.isOpen) this.close();
            } else {
                window.open('https://wa.me/994559308887?text=Salam!%20SteamStore-dan%20Phantom%20Blade%20Zero%20(11,99%20AZN)%20sifari%C5%9F%20etm%C9%99k%20ist%C9%99yir%C9%99m.', '_blank');
                if (this.isOpen) this.close();
            }
        }
    };

    /* ==========================================================
       FOOTBALL MANAGER 2027 MANAGER
       ========================================================== */
    var Fm27Manager = {
        modalEl: null,
        isOpen: false,
        soundtrackAudio: null,
        isPlaying: false,

        init: function() {
            var self = this;
            this.modalEl = document.getElementById('fm27ModalOverlay');
            this.initSoundtrack();

            if (this.modalEl) {
                this.modalEl.addEventListener('click', function(e) {
                    if (e.target === self.modalEl) {
                        self.close();
                    }
                });
            }

            window.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && self.isOpen) {
                    self.close();
                }
            });

            this.initHoverSound();
        },

        initSoundtrack: function() {
            var audio = document.getElementById('game-soundtrack');
            if (!audio) {
                audio = document.createElement('audio');
                audio.id = 'game-soundtrack';
                audio.preload = 'auto';
                audio.style.display = 'none';
                document.body.appendChild(audio);
            }
            this.soundtrackAudio = audio;
        },

        initHoverSound: function() {
            var self = this;
            var banner = document.getElementById('fm27InpageBanner');
            if (banner) {
                var hoverTimer = null;
                banner.addEventListener('mouseenter', function() {
                    clearTimeout(hoverTimer);
                    hoverTimer = setTimeout(function() {
                        var modal = document.querySelector('.game-info-modal.active') || 
                                    document.querySelector('.fc27-modal-overlay.active') ||
                                    document.querySelector('.cod-modal-overlay.active') ||
                                    document.querySelector('.phantom-modal-overlay.active') ||
                                    document.querySelector('.fm27-modal-overlay.active');
                        if (!modal) {
                            self.playSoundtrack();
                        }
                    }, 60);
                });

                banner.addEventListener('mouseleave', function() {
                    clearTimeout(hoverTimer);
                    var modal = document.querySelector('.game-info-modal.active') || 
                                document.querySelector('.fc27-modal-overlay.active') ||
                                document.querySelector('.cod-modal-overlay.active') ||
                                document.querySelector('.phantom-modal-overlay.active') ||
                                document.querySelector('.fm27-modal-overlay.active');
                    if (!modal) {
                        self.stopSoundtrack();
                    }
                });
            }
        },

        playSoundtrack: function() {
            if (window.Gta6Manager && window.Gta6Manager.isPlaying) {
                window.Gta6Manager.stopSoundtrack();
            }
            if (window.PhantomManager && window.PhantomManager.isPlaying) {
                window.PhantomManager.stopSoundtrack();
            }
            if (window.CodManager && window.CodManager.isPlaying) {
                window.CodManager.stopSoundtrack();
            }
            if (window.Fc27Manager && window.Fc27Manager.isPlaying) {
                window.Fc27Manager.stopSoundtrack();
            }

            var audio = this.soundtrackAudio || document.getElementById('game-soundtrack');
            if (!audio) {
                this.initSoundtrack();
                audio = this.soundtrackAudio;
            }
            var self = this;
            try {
                var currentSrc = decodeURIComponent(audio.getAttribute('src') || '');
                if (!currentSrc.includes('fm27_soundtrack.mp3')) {
                    audio.src = 'fm27_soundtrack.mp3';
                    audio.load();
                }
                audio.muted = false;
                audio.volume = 0.55;
                var playPromise = audio.play();
                if (playPromise !== undefined) {
                    playPromise.then(function() {
                        self.isPlaying = true;
                        self.updateUI();
                    }).catch(function(err) {
                        console.warn('FM27 audio play failed:', err);
                        self.isPlaying = false;
                        self.updateUI();
                    });
                }
            } catch(e) {
                console.warn('FM27 audio exception:', e);
            }
        },

        stopSoundtrack: function() {
            var audio = this.soundtrackAudio || document.getElementById('game-soundtrack');
            if (audio) {
                try {
                    var currentSrc = decodeURIComponent(audio.getAttribute('src') || '');
                    if (currentSrc.includes('fm27_soundtrack.mp3')) {
                        audio.pause();
                        audio.currentTime = 0;
                    }
                } catch(e) {}
            }
            this.isPlaying = false;
            this.updateUI();
        },

        toggleSound: function() {
            if (this.isPlaying) {
                this.stopSoundtrack();
            } else {
                this.playSoundtrack();
            }
        },

        updateUI: function() {
            var inpageBar = document.getElementById('fm27InpageSoundBar');
            var inpageBtn = document.getElementById('fm27InpagePlayBtn');
            var modalSoundBtn = document.getElementById('fm27SoundBtn');

            if (this.isPlaying) {
                if (inpageBar) inpageBar.classList.add('playing');
                if (inpageBtn) inpageBtn.innerHTML = '<i class="fas fa-pause"></i> <span>Durdur</span>';
                if (modalSoundBtn) modalSoundBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
            } else {
                if (inpageBar) inpageBar.classList.remove('playing');
                if (inpageBtn) inpageBtn.innerHTML = '<i class="fas fa-play"></i> <span>Dinlə</span>';
                if (modalSoundBtn) modalSoundBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
            }
        },

        open: function() {
            if (!this.modalEl) {
                this.modalEl = document.getElementById('fm27ModalOverlay');
            }
            if (!this.modalEl) return;

            this.modalEl.classList.add('active');
            this.isOpen = true;
            document.body.style.overflow = 'hidden';

            this.playSoundtrack();

            try {
                var s = document.getElementById('clickSound');
                if (s) { s.currentTime = 0; s.volume = 0.3; s.play().catch(function(){}); }
            } catch(e) {}
        },

        close: function() {
            if (!this.modalEl) return;
            this.modalEl.classList.remove('active');
            this.isOpen = false;
            document.body.style.overflow = '';
            this.stopSoundtrack();
        },

        addToCart: function() {
            if (typeof window.sebeteElaveEt === 'function') {
                window._cartCurrentItem = {
                    title: 'Football Manager 2027',
                    price: 11.99,
                    img: 'sekiller/fm27.jpg'
                };
                window.sebeteElaveEt();
                if (this.isOpen) this.close();
            } else {
                window.open('https://wa.me/994559308887?text=Salam!%20SteamStore-dan%20Football%20Manager%202027%20(11,99%20AZN)%20sifari%C5%9F%20etm%C9%99k%20ist%C9%99yir%C9%99m.', '_blank');
                if (this.isOpen) this.close();
            }
        }
    };

    /* ==========================================================
       GRAND THEFT AUTO VI (GTA 6) MANAGER
       ========================================================== */
    var Gta6Manager = {
        modalEl: null,
        isOpen: false,
        soundtrackAudio: null,
        isPlaying: false,

        init: function() {
            var self = this;
            this.modalEl = document.getElementById('gta6ModalOverlay');
            this.initSoundtrack();

            if (this.modalEl) {
                this.modalEl.addEventListener('click', function(e) {
                    if (e.target === self.modalEl) {
                        self.close();
                    }
                });
            }

            window.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && self.isOpen) {
                    self.close();
                }
            });

            this.initHoverSound();
            this.initAutoAd();
        },

        initSoundtrack: function() {
            var audio = document.getElementById('game-soundtrack');
            if (!audio) {
                audio = document.createElement('audio');
                audio.id = 'game-soundtrack';
                audio.preload = 'auto';
                audio.style.display = 'none';
                document.body.appendChild(audio);
            }
            this.soundtrackAudio = audio;
        },

        initHoverSound: function() {
            var self = this;
            var banner = document.getElementById('gta6InpageBanner');
            if (banner) {
                var hoverTimer = null;
                banner.addEventListener('mouseenter', function() {
                    clearTimeout(hoverTimer);
                    hoverTimer = setTimeout(function() {
                        var modal = document.querySelector('.game-info-modal.active') || 
                                    document.querySelector('.fc27-modal-overlay.active') ||
                                    document.querySelector('.cod-modal-overlay.active') ||
                                    document.querySelector('.phantom-modal-overlay.active') ||
                                    document.querySelector('.fm27-modal-overlay.active') ||
                                    document.querySelector('.gta6-modal-overlay.active');
                        if (!modal) {
                            self.playSoundtrack();
                        }
                    }, 60);
                });

                banner.addEventListener('mouseleave', function() {
                    clearTimeout(hoverTimer);
                    var modal = document.querySelector('.game-info-modal.active') || 
                                document.querySelector('.fc27-modal-overlay.active') ||
                                document.querySelector('.cod-modal-overlay.active') ||
                                document.querySelector('.phantom-modal-overlay.active') ||
                                document.querySelector('.fm27-modal-overlay.active') ||
                                document.querySelector('.gta6-modal-overlay.active');
                    if (!modal) {
                        self.stopSoundtrack();
                    }
                });
            }
        },

        initAutoAd: function() {
            var self = this;
            // Sayt açılanda ekrana animasiya ilə gələn reklam - GECİKMƏDƏN
            self.open(true);
        },

        playSoundtrack: function() {
            if (window.Fm27Manager && window.Fm27Manager.isPlaying) {
                window.Fm27Manager.stopSoundtrack();
            }
            if (window.PhantomManager && window.PhantomManager.isPlaying) {
                window.PhantomManager.stopSoundtrack();
            }
            if (window.CodManager && window.CodManager.isPlaying) {
                window.CodManager.stopSoundtrack();
            }
            if (window.Fc27Manager && window.Fc27Manager.isPlaying) {
                window.Fc27Manager.stopSoundtrack();
            }

            var audio = this.soundtrackAudio || document.getElementById('game-soundtrack');
            if (!audio) {
                this.initSoundtrack();
                audio = this.soundtrackAudio;
            }
            var self = this;
            try {
                var currentSrc = decodeURIComponent(audio.getAttribute('src') || '');
                var needsNewSrc = !currentSrc.includes('gta6_soundtrack.mp3');
                if (needsNewSrc) {
                    audio.src = 'gta6_soundtrack.mp3';
                    audio.load();
                }
                audio.volume = 0.55;

                var setStartTime = function() {
                    try {
                        if (audio.currentTime < 10) {
                            audio.currentTime = 10;
                        }
                    } catch(e) {}
                };

                if (audio.readyState >= 1) {
                    setStartTime();
                } else {
                    var onMeta = function() {
                        audio.removeEventListener('loadedmetadata', onMeta);
                        setStartTime();
                    };
                    audio.addEventListener('loadedmetadata', onMeta);
                }

                // 1. Birbaşa səsli oxutmağa cəhd et
                audio.muted = false;
                var playPromise = audio.play();
                if (playPromise !== undefined) {
                    playPromise.then(function() {
                        setStartTime();
                        self.isPlaying = true;
                        self.updateUI();
                    }).catch(function(err) {
                        // Brauzer autoplay səbəbindən blokladıqda UI Dinlə qalır və ilk toxunuşda dərhal səs açılır
                        self.isPlaying = false;
                        self.updateUI();

                        var unlockPlay = function(e) {
                            ['click', 'touchend', 'pointerdown', 'keydown'].forEach(function(ev) {
                                window.removeEventListener(ev, unlockPlay, true);
                                document.removeEventListener(ev, unlockPlay, true);
                            });
                            if (window.Gta6Manager) {
                                window.Gta6Manager.playSoundtrack();
                            }
                        };

                        ['click', 'touchend', 'pointerdown', 'keydown'].forEach(function(ev) {
                            window.addEventListener(ev, unlockPlay, { once: true, capture: true });
                            document.addEventListener(ev, unlockPlay, { once: true, capture: true });
                        });
                    });
                }
            } catch(e) {
                console.warn('GTA6 audio exception:', e);
            }
        },

        stopSoundtrack: function() {
            var audio = this.soundtrackAudio || document.getElementById('game-soundtrack');
            if (audio) {
                try {
                    var currentSrc = decodeURIComponent(audio.getAttribute('src') || '');
                    if (currentSrc.includes('gta6_soundtrack.mp3')) {
                        audio.pause();
                        audio.currentTime = 10;
                    }
                } catch(e) {}
            }
            this.isPlaying = false;
            this.updateUI();
        },

        toggleSound: function() {
            if (this.isPlaying) {
                this.stopSoundtrack();
            } else {
                var audio = this.soundtrackAudio || document.getElementById('game-soundtrack');
                if (audio) {
                    audio.muted = false;
                    audio.volume = 0.55;
                    try {
                        if (audio.currentTime < 10) audio.currentTime = 10;
                    } catch(e) {}
                }
                this.playSoundtrack();
            }
        },

        updateUI: function() {
            var inpageBar = document.getElementById('gta6InpageSoundBar');
            var inpageBtn = document.getElementById('gta6InpagePlayBtn');
            var modalSoundBtn = document.getElementById('gta6SoundBtn');
            var modalBar = document.getElementById('gta6ModalSoundBar');
            var modalPlayBtn = document.getElementById('gta6ModalPlayBtn');

            if (this.isPlaying) {
                if (inpageBar) inpageBar.classList.add('playing');
                if (inpageBtn) inpageBtn.innerHTML = '<i class="fas fa-pause"></i> <span>Durdur</span>';
                if (modalBar) modalBar.classList.add('playing');
                if (modalPlayBtn) modalPlayBtn.innerHTML = '<i class="fas fa-pause"></i> <span>Durdur</span>';
                if (modalSoundBtn) {
                    modalSoundBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
                    modalSoundBtn.classList.add('playing');
                }
            } else {
                if (inpageBar) inpageBar.classList.remove('playing');
                if (inpageBtn) inpageBtn.innerHTML = '<i class="fas fa-play"></i> <span>Dinlə</span>';
                if (modalBar) modalBar.classList.remove('playing');
                if (modalPlayBtn) modalPlayBtn.innerHTML = '<i class="fas fa-play"></i> <span>Dinlə</span>';
                if (modalSoundBtn) {
                    modalSoundBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
                    modalSoundBtn.classList.remove('playing');
                }
            }
        },

        open: function(isAd) {
            if (!this.modalEl) {
                this.modalEl = document.getElementById('gta6ModalOverlay');
            }
            if (!this.modalEl) return;

            this.modalEl.classList.add('active');
            this.isOpen = true;
            document.body.style.overflow = 'hidden';

            this.playSoundtrack();

            try {
                var s = document.getElementById('clickSound');
                if (s) { s.currentTime = 0; s.volume = 0.3; s.play().catch(function(){}); }
            } catch(e) {}
        },

        close: function() {
            if (!this.modalEl) return;
            this.modalEl.classList.remove('active');
            this.isOpen = false;
            document.body.style.overflow = '';
            this.stopSoundtrack();
        },

        addToCart: function(tier) {
            var title = 'GTA 6 Ultimate Edition PS5 (Secondary)';
            var price = 94.99;
            if (tier === 'universal') {
                title = 'GTA 6 Ultimate Edition PS5 (Universal)';
                price = 119.99;
            }
            if (typeof window.sebeteElaveEt === 'function') {
                window._cartCurrentItem = {
                    title: title,
                    price: price,
                    img: 'sekiller/gta6.jpg'
                };
                window.sebeteElaveEt();
                if (this.isOpen) this.close();
            } else {
                var waText = encodeURIComponent('Salam! SteamStore-dan ' + title + ' (' + price + ' AZN) sifariş etmək istəyirəm.');
                window.open('https://wa.me/994559308887?text=' + waText, '_blank');
                if (this.isOpen) this.close();
            }
        }
    };

    /* Qlobal Pəncərə İxracı */
    window.openGta6Modal = function() { Gta6Manager.open(); };
    window.closeGta6Modal = function() { Gta6Manager.close(); };
    window.toggleGta6Sound = function() { Gta6Manager.toggleSound(); };
    window.toggleGta6Soundtrack = function() { Gta6Manager.toggleSound(); };
    window.addGta6ToCart = function(tier) { Gta6Manager.addToCart(tier); };
    window.Gta6Manager = Gta6Manager;

    window.openFm27Modal = function() { Fm27Manager.open(); };
    window.closeFm27Modal = function() { Fm27Manager.close(); };
    window.toggleFm27Sound = function() { Fm27Manager.toggleSound(); };
    window.toggleFm27Soundtrack = function() { Fm27Manager.toggleSound(); };
    window.addFm27ToCart = function() { Fm27Manager.addToCart(); };
    window.Fm27Manager = Fm27Manager;

    window.openFc27Modal = function() { Fc27Manager.open(); };
    window.closeFc27Modal = function() { Fc27Manager.close(); };
    window.toggleFc27Sound = function() { Fc27Manager.toggleSound(); };
    window.toggleFc27Soundtrack = function() { Fc27Manager.toggleSound(); };
    window.addFc27ToCart = function() { Fc27Manager.addToCart(); };
    window.Fc27Manager = Fc27Manager;

    window.openCodModal = function() { CodManager.open(); };
    window.closeCodModal = function() { CodManager.close(); };
    window.toggleCodSound = function() { CodManager.toggleSound(); };
    window.toggleCodSoundtrack = function() { CodManager.toggleSound(); };
    window.addCodToCart = function() { CodManager.addToCart(); };
    window.CodManager = CodManager;

    window.openPhantomModal = function() { PhantomManager.open(); };
    window.closePhantomModal = function() { PhantomManager.close(); };
    window.togglePhantomSound = function() { PhantomManager.toggleSound(); };
    window.togglePhantomSoundtrack = function() { PhantomManager.toggleSound(); };
    window.addPhantomToCart = function() { PhantomManager.addToCart(); };
    window.PhantomManager = PhantomManager;

    function initAll() {
        Gta6Manager.init();
        Fm27Manager.init();
        PhantomManager.init();
        CodManager.init();
        Fc27Manager.init();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAll);
    } else {
        initAll();
    }

})(typeof window !== 'undefined' ? window : this);
