// Solar System Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Add click events to planets for information
    const planets = document.querySelectorAll('.planet');
    const infoItems = document.querySelectorAll('.info-item');

    // Planet data
    const planetData = {
        mercury: {
            name: 'Sao Thủy (Mercury)',
            distance: '57.9 triệu km từ Mặt Trời',
            diameter: '4,879 km',
            fact: 'Một năm trên Sao Thủy chỉ dài 88 ngày Trái Đất!'
        },
        venus: {
            name: 'Sao Kim (Venus)',
            distance: '108.2 triệu km từ Mặt Trời',
            diameter: '12,104 km',
            fact: 'Sao Kim quay ngược chiều so với hầu hết các hành tinh khác!'
        },
        earth: {
            name: 'Trái Đất (Earth)',
            distance: '149.6 triệu km từ Mặt Trời',
            diameter: '12,742 km',
            fact: 'Hành tinh duy nhất có sự sống mà chúng ta biết đến!'
        },
        mars: {
            name: 'Sao Hỏa (Mars)',
            distance: '227.9 triệu km từ Mặt Trời',
            diameter: '6,779 km',
            fact: 'Sao Hỏa có núi cao nhất trong hệ Mặt Trời - Olympus Mons!'
        },
        jupiter: {
            name: 'Sao Mộc (Jupiter)',
            distance: '778.5 triệu km từ Mặt Trời',
            diameter: '139,820 km',
            fact: 'Sao Mộc lớn hơn tất cả các hành tinh khác cộng lại!'
        },
        saturn: {
            name: 'Sao Thổ (Saturn)',
            distance: '1.43 tỷ km từ Mặt Trời',
            diameter: '116,460 km',
            fact: 'Vành đai của Sao Thổ được tạo thành từ hàng tỷ mảnh băng!'
        },
        uranus: {
            name: 'Sao Thiên Vương (Uranus)',
            distance: '2.87 tỷ km từ Mặt Trời',
            diameter: '50,724 km',
            fact: 'Sao Thiên Vương quay nghiêng một bên như một quả bóng lăn!'
        },
        neptune: {
            name: 'Sao Hải Vương (Neptune)',
            distance: '4.50 tỷ km từ Mặt Trời',
            diameter: '49,244 km',
            fact: 'Sao Hải Vương có gió mạnh nhất trong hệ Mặt Trời!'
        }
    };

    // Add hover effect to planets
    planets.forEach(planet => {
        planet.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(-50%) scale(1.5)';
            this.style.transition = 'transform 0.3s ease';
            this.style.cursor = 'pointer';
        });

        planet.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(-50%) scale(1)';
        });

        // Click event to show information
        planet.addEventListener('click', function() {
            const planetClass = Array.from(this.classList).find(cls =>
                Object.keys(planetData).includes(cls)
            );

            if (planetClass && planetData[planetClass]) {
                showPlanetInfo(planetData[planetClass]);
            }
        });
    });

    // Highlight corresponding info when hovering over planet
    planets.forEach((planet, index) => {
        planet.addEventListener('mouseenter', function() {
            if (infoItems[index]) {
                infoItems[index].style.background = 'rgba(255, 255, 255, 0.15)';
                infoItems[index].style.transition = 'background 0.3s ease';
            }
        });

        planet.addEventListener('mouseleave', function() {
            if (infoItems[index]) {
                infoItems[index].style.background = 'rgba(255, 255, 255, 0.05)';
            }
        });
    });

    // Function to show planet information in a modal/alert
    function showPlanetInfo(data) {
        // Create a custom modal
        const modal = document.createElement('div');
        modal.className = 'planet-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>${data.name}</h2>
                <p><strong>Khoảng cách:</strong> ${data.distance}</p>
                <p><strong>Đường kính:</strong> ${data.diameter}</p>
                <p><strong>Điều thú vị:</strong> ${data.fact}</p>
            </div>
        `;

        document.body.appendChild(modal);

        // Style the modal
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        `;

        const modalContent = modal.querySelector('.modal-content');
        modalContent.style.cssText = `
            background: linear-gradient(135deg, #1a1a3a, #0a0a1a);
            padding: 40px;
            border-radius: 15px;
            border: 2px solid rgba(255, 215, 0, 0.3);
            max-width: 500px;
            position: relative;
            box-shadow: 0 0 50px rgba(255, 215, 0, 0.2);
        `;

        const closeBtn = modal.querySelector('.close-modal');
        closeBtn.style.cssText = `
            position: absolute;
            top: 15px;
            right: 20px;
            font-size: 30px;
            cursor: pointer;
            color: #ffd700;
        `;

        // Close modal on click
        closeBtn.addEventListener('click', () => modal.remove());
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    // Add stars to background
    function createStars() {
        const starsContainer = document.createElement('div');
        starsContainer.className = 'stars';
        starsContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
        `;

        for (let i = 0; i < 100; i++) {
            const star = document.createElement('div');
            star.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: white;
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: twinkle ${2 + Math.random() * 3}s ease-in-out infinite;
                opacity: ${Math.random()};
            `;
            starsContainer.appendChild(star);
        }

        document.body.appendChild(starsContainer);

        // Add twinkle animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes twinkle {
                0%, 100% { opacity: 0.3; }
                50% { opacity: 1; }
            }
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }

    createStars();

    // Add console message
    console.log('🌍 Welcome to the Solar System! 🌞');
    console.log('Click on any planet to learn more about it!');
});
