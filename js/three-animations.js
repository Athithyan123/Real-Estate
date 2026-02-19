// 3D Background Animation with Three.js
const container = document.getElementById('canvas-container');
let scene, camera, renderer, particles;

function init3D() {
    // Scene setup
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1a3b2e); // Dark green background
    
    // Camera setup
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;
    
    // Renderer setup
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);
    
    // Create floating particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1000;
    const posArray = new Float32Array(particlesCount * 3);
    
    for(let i = 0; i < particlesCount * 3; i += 3) {
        // Random positions in a sphere
        const radius = 20;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        
        posArray[i] = radius * Math.sin(phi) * Math.cos(theta);
        posArray[i+1] = radius * Math.sin(phi) * Math.sin(theta);
        posArray[i+2] = radius * Math.cos(phi);
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    // Create material with gold color
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.1,
        color: 0xc6a15b,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });
    
    particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);
    
    // Add ambient light
    const ambientLight = new THREE.AmbientLight(0x404040);
    scene.add(ambientLight);
    
    // Add point lights for golden glow
    const light1 = new THREE.PointLight(0xc6a15b, 1, 50);
    light1.position.set(10, 10, 10);
    scene.add(light1);
    
    const light2 = new THREE.PointLight(0xc6a15b, 1, 50);
    light2.position.set(-10, -10, 10);
    scene.add(light2);
    
    // Add floating geometric shapes
    const geometry = new THREE.IcosahedronGeometry(1, 0);
    const material = new THREE.MeshStandardMaterial({
        color: 0xc6a15b,
        wireframe: true,
        transparent: true,
        opacity: 0.2
    });
    
    for(let i = 0; i < 5; i++) {
        const mesh = new THREE.Mesh(geometry, material);
        const angle = (i / 5) * Math.PI * 2;
        mesh.position.set(
            Math.cos(angle) * 15,
            Math.sin(angle) * 15,
            Math.sin(angle * 2) * 5
        );
        mesh.scale.set(2, 2, 2);
        scene.add(mesh);
    }
    
    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        
        // Rotate particles
        particles.rotation.x += 0.0001;
        particles.rotation.y += 0.0002;
        
        // Rotate scene based on mouse position
        if (mouseX && mouseY) {
            scene.rotation.x += (mouseY * 0.001 - scene.rotation.x) * 0.05;
            scene.rotation.y += (mouseX * 0.001 - scene.rotation.y) * 0.05;
        }
        
        renderer.render(scene, camera);
    }
    
    animate();
}

// Mouse interaction
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
});

// Handle window resize
window.addEventListener('resize', () => {
    if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }
});

// Initialize 3D when page loads
window.addEventListener('load', init3D);

// 3D Card Tilt Effect
document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
});

// Particle explosion effect on button click
document.querySelectorAll('.btn-gold').forEach(btn => {
    btn.addEventListener('click', createExplosion);
});

function createExplosion(e) {
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Create particle explosion
    for(let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'explosion-particle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.backgroundColor = '#c6a15b';
        particle.style.position = 'absolute';
        particle.style.width = '5px';
        particle.style.height = '5px';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        
        e.target.appendChild(particle);
        
        const angle = (i / 20) * Math.PI * 2;
        const velocity = 5;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let opacity = 1;
        
        function animateParticle() {
            if (opacity <= 0) {
                particle.remove();
                return;
            }
            
            const currentX = parseFloat(particle.style.left);
            const currentY = parseFloat(particle.style.top);
            
            particle.style.left = (currentX + vx) + 'px';
            particle.style.top = (currentY + vy) + 'px';
            particle.style.opacity = opacity;
            
            opacity -= 0.02;
            
            requestAnimationFrame(animateParticle);
        }
        
        requestAnimationFrame(animateParticle);
    }
}

// Smooth page transitions
document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', (e) => {
        if (link.href && !link.href.includes('#') && link.href !== window.location.href) {
            e.preventDefault();
            
            // Fade out animation
            document.body.style.opacity = '0';
            document.body.style.transform = 'scale(0.95)';
            document.body.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                window.location.href = link.href;
            }, 500);
        }
    });
});

// Page load animation
document.body.style.opacity = '0';
document.body.style.transform = 'scale(0.95)';
document.body.style.transition = 'all 0.5s ease';

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    document.body.style.transform = 'scale(1)';
});