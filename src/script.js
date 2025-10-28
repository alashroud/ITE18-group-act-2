import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import * as dat from 'lil-gui'

/**
 * Base
 */
// Debug
const gui = new dat.GUI()

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Textures
 */
const textureLoader = new THREE.TextureLoader()

// Door textures
const doorColorTexture = textureLoader.load('/textures/door/color.jpg')
const doorAlphaTexture = textureLoader.load('/textures/door/alpha.jpg')
const doorAmbientOcclusionTexture = textureLoader.load('/textures/door/ambientOcclusion.jpg')
const doorHeightTexture = textureLoader.load('/textures/door/height.jpg')
const doorNormalTexture = textureLoader.load('/textures/door/normal.jpg')
const doorMetalnessTexture = textureLoader.load('/textures/door/metalness.jpg')
const doorRoughnessTexture = textureLoader.load('/textures/door/roughness.jpg')

// Grass textures
const grassColorTexture = textureLoader.load('/textures/grass/color.jpg')
const grassAmbientOcclusionTexture = textureLoader.load('/textures/grass/ambientOcclusion.jpg')
const grassNormalTexture = textureLoader.load('/textures/grass/normal.jpg')
const grassRoughnessTexture = textureLoader.load('/textures/grass/roughness.jpg')

//Wall Textures
const wallColorTexture = textureLoader.load('textures/bricks/Substance_graph_BaseColor.jpg')
const wallAmbientOcclusionTexture = textureLoader.load('textures/bricks/Substance_graph_AmbientOcclusion.jpg')
const wallNormalTexture = textureLoader.load('textures/bricks/Substance_graph_Normal.jpg')
const wallRoughnessTexture = textureLoader.load('textures/bricks/Substance_graph_Roughness.jpg')
const wallDissplacementTexture = textureLoader.load('textures/bricks/Substance_graph_Height.png')

// Configure grass textures to repeat
grassColorTexture.repeat.set(50, 50)
grassAmbientOcclusionTexture.repeat.set(50, 50)
grassNormalTexture.repeat.set(50, 50)
grassRoughnessTexture.repeat.set(50, 50)

grassColorTexture.wrapS = THREE.RepeatWrapping
grassAmbientOcclusionTexture.wrapS = THREE.RepeatWrapping
grassNormalTexture.wrapS = THREE.RepeatWrapping
grassRoughnessTexture.wrapS = THREE.RepeatWrapping

grassColorTexture.wrapT = THREE.RepeatWrapping
grassAmbientOcclusionTexture.wrapT = THREE.RepeatWrapping
grassNormalTexture.wrapT = THREE.RepeatWrapping
grassRoughnessTexture.wrapT = THREE.RepeatWrapping

/**
 * House
 */
// House container
const house = new THREE.Group()
scene.add(house)

// Walls
const wallMaterial = new THREE.MeshStandardMaterial({
    map: wallColorTexture,
    aoMap: wallAmbientOcclusionTexture,
    normalMap: wallNormalTexture,
    roughnessMap: wallRoughnessTexture,
    displacementMap: wallDissplacementTexture,
    displacementScale: 0.002,
    roughness: 0.8
});
// First wall
const walls1 = new THREE.Mesh(
    new THREE.BoxGeometry(4, 4, 6, 20, 20, 20),
    wallMaterial
)
walls1.position.set(0, 1.9, -0.98)
walls1.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(walls1.geometry.attributes.uv.array, 2));
// Second wall
const walls2 = new THREE.Mesh(
    new THREE.BoxGeometry(3, 4, 5, 20, 20 ,20),
    wallMaterial
);
walls2.position.set(3.5, 2, -0.98)
walls2.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(walls2.geometry.attributes.uv.array, 2))
// Third wall
const walls3 = new THREE.Mesh(
    new THREE.BoxGeometry(3, 4, 5, 20, 20, 20),
    wallMaterial
)
walls3.position.set(-3.5, 2, -0.98)
walls3.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(walls3.geometry.attributes.uv.array, 2))
const walls4 = new THREE.Mesh(
    new THREE.CylinderGeometry(1.7, 2.2, 4.5, 50, 20 ,20 ,20),
    wallMaterial
)
walls4.position.set(0, 6.8, -0.98)
walls4.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(walls3.geometry.attributes.uv.array, 2))
house.add(walls1, walls2, walls3, walls4)

//Slabs
const slab1 = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.4, 2),
    wallMaterial
)

slab1.position.set(0, 0.2, 2.8)
slab1.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(walls3.geometry.attributes.uv.array, 2))
const slab2 = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 0.3, 0.3),
    wallMaterial
)
slab2.position.set(3.5, 1, 1.5)
slab2.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(walls3.geometry.attributes.uv.array, 2))
const slab3 = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 0.3, 0.3),
    wallMaterial
)
slab3.position.set(-3.5, 1, 1.5)
slab3.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(walls3.geometry.attributes.uv.array, 2))

house.add(slab1, slab2, slab3)

const roofMaterial = new THREE.MeshStandardMaterial({
    map: textureLoader.load('textures/Roof/Roof_basecolor.png'),
    aoMap: textureLoader.load('textures/Roof/Roof_ambientOcclusion.png'),
    displacementMap: textureLoader.load('textures/Roof/Roof_height.png'),
    normalMap: textureLoader.load('textures/Roof/Roof_normal.png'),
    roughnessMap: textureLoader.load('textures/Roof/Roof_roughness.png'),
    displacementScale: 0,
    roughness: 1
})

// Roof
const roof1 = new THREE.Mesh(
    new THREE.ConeGeometry(5, 2.5, 4),
    roofMaterial
)
roof1.rotation.y = Math.PI * 0.25
roof1.position.set(-2.15, 4.8, -0.98)
const roof2 = new THREE.Mesh(
    new THREE.ConeGeometry(5, 2.5, 4),
    roofMaterial
)
roof2.rotation.y = Math.PI * 0.25
roof2.position.set(2.15, 4.82, -0.98)
const roof3 = new THREE.Mesh(
    new THREE.ConeGeometry(1.65, 1, 4),
    roofMaterial
)
roof3.rotation.y = Math.PI * 0.25
roof3.position.set(0, 2.69 , 2.8)
const roof4 = new THREE.Mesh(
    new THREE.ConeGeometry(2.5, 2, 50),
    roofMaterial
)
roof4.rotation.y = Math.PI * 0.33
roof4.position.set(0.05, 10, -0.98)
house.add(roof1, roof2, roof3, roof4)

// Door
const door = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 1.7, 100, 100),
    new THREE.MeshStandardMaterial({
        map: doorColorTexture,
        transparent: true,
        alphaMap: doorAlphaTexture,
        aoMap: doorAmbientOcclusionTexture,
        displacementMap: doorHeightTexture,
        displacementScale: 0.1,
        normalMap: doorNormalTexture,
        metalnessMap: doorMetalnessTexture,
        roughnessMap: doorRoughnessTexture
    })
)
door.position.y = 1.3
door.position.z = 2 + 0.01
door.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(door.geometry.attributes.uv.array, 2))
house.add(door)

// Bushes
const bushGeometry = new THREE.SphereGeometry(1, 16, 16)
const bushMaterial = new THREE.MeshStandardMaterial({ color: '#89c854' })

const bush1 = new THREE.Mesh(bushGeometry, bushMaterial)
bush1.scale.set(0.5, 0.5, 0.5)
bush1.position.set(1.2, 0.2, 2.2)

const bush2 = new THREE.Mesh(bushGeometry, bushMaterial)
bush2.scale.set(0.25, 0.25, 0.25)
bush2.position.set(1.8, 0.1, 2.1)

const bush3 = new THREE.Mesh(bushGeometry, bushMaterial)
bush3.scale.set(0.4, 0.4, 0.4)
bush3.position.set(-1.2, 0.1, 2.2)

const bush4 = new THREE.Mesh(bushGeometry, bushMaterial)
bush4.scale.set(0.15, 0.15, 0.15)
bush4.position.set(-1.4, 0.05, 2.6)
house.add(bush1, bush2, bush3, bush4)

//Pillars
const pillar1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.15, 2,10),
    wallMaterial
)
pillar1.position.set(-0.8, 1.2, 3.5)
const pillar2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.15, 2,10),
    wallMaterial
)
pillar2.position.set(0.8, 1.2, 3.5)
scene.add(pillar1, pillar2)

const leavesMaterial = new THREE.MeshStandardMaterial({
    map: textureLoader.load('/textures/grass/color.jpg'),
    aoMap: textureLoader.load('/textures/grass/ambientOcclusion.jpg'),
    normalMap: textureLoader.load('/textures/grass/normal.jpg'),
    roughnessMap: textureLoader.load('/textures/grass/roughness.jpg')
})
//Pine Tree
function addPineTree(scene, x=0, y=0, z=0) {
    // Trunk
    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.2, 1, 8),
        new THREE.MeshStandardMaterial({ color: '#4D301B'})
    )
    trunk.position.set(x, y-1.7, z)
    trunk.castShadow = true
    scene.add(trunk)

    // Pine leaves (cone)
    const leaves1 = new THREE.Mesh(
        new THREE.ConeGeometry(1, 2, 20),
        leavesMaterial
    )
    leaves1.position.set(x, y + 1.25, z) // On top
    leaves1.castShadow = true
        const leaves2 = new THREE.Mesh(
        new THREE.ConeGeometry(1, 2, 20),
        leavesMaterial
    )
    leaves2.position.set(x, y + 0.55, z) // On middle
    leaves2.castShadow = true
        const leaves3 = new THREE.Mesh(
        new THREE.ConeGeometry(1, 2, 20),
        leavesMaterial
    )
    leaves3.position.set(x, y - 0.2, z) // On bottom
    leaves3.castShadow = true
    scene.add(leaves1, leaves2, leaves3)
}


const houseCenterX = 0; // Change if house/graveyard is offset in your scene
const houseCenterZ = 0;
const innerRadius = 13; // Radius of clear space around house/graves
const outerRadius = 45; // How far trees extend from center

const woodlandDensity = 300; // How many trees, increase for more
for(let i = 0; i < woodlandDensity; i++) {
    // Pick random angle around the center
    const angle = Math.random() * Math.PI * 4 ;
    // Place between inner and outer radius, "thick band"
    const radius = innerRadius + Math.random() * (outerRadius - innerRadius);

    const x = houseCenterX + Math.cos(angle) * radius;
    const z = houseCenterZ + Math.sin(angle) * radius;

    addPineTree(scene, x, 2, z);
}
/**
 * Graves
 */
const graves = new THREE.Group()
scene.add(graves)

const graveGeometry = new THREE.BoxGeometry(0.6, 0.8, 0.2)
const graveMaterial = new THREE.MeshStandardMaterial({ color: '#b2b6b1' })

const seededRandom = (seed) => {
    const x = Math.sin(seed) * 100000;
    return x - Math.floor(x);
}

for(let i = 0; i < 50; i++) {
    // Use the index as seed for consistent but irregular positioning
    const angle = seededRandom(i * 2.5) * Math.PI * 3
    const radius = 6 + seededRandom(i * 6) * 10
    const x = Math.cos(angle) * radius
    const z = Math.sin(angle) * radius

    const grave = new THREE.Mesh(graveGeometry, graveMaterial)
    grave.position.set(x, 0.3, z)
    grave.rotation.z = (seededRandom(i * 5.1) - 0.5) * 0.4
    grave.rotation.y = (seededRandom(i * 7.3) - 0.5) * 0.4
    
    graves.add(grave)
}

/**
 * Fog
 */
let fogColor = 0xFFFFF0
scene.fog = new THREE.Fog(fogColor, 3, 25)

/**
 * Floor
 */
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 100, 250, 250),
    new THREE.MeshStandardMaterial({
        map: grassColorTexture,
        aoMap: grassAmbientOcclusionTexture,
        normalMap: grassNormalTexture,
        roughnessMap: grassRoughnessTexture
    })
)
floor.rotation.x = -Math.PI * 0.5
floor.position.y = 0
floor.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(floor.geometry.attributes.uv.array, 2))
scene.add(floor)

//Particles
const fogCount = 1000;
const fogPositions = new Float32Array(fogCount * 3);
const fogAngles = [];
const fogRadius = [];

for (let i = 0; i < fogCount; i++) {
    const angle = Math.random() * Math.PI * 2;        // random direction
    const radiusVal = 15 + Math.random() * 28;         // random distance
    fogPositions[i * 3] = Math.cos(angle) * radiusVal; // x
    fogPositions[i * 3 + 1] = 0.6 + Math.random() * 2; // y (height)
    fogPositions[i * 3 + 2] = Math.sin(angle) * radiusVal; // z

    fogAngles.push(angle);
    fogRadius.push(radiusVal);
}

const fogGeometry = new THREE.BufferGeometry();
fogGeometry.setAttribute('position', new THREE.BufferAttribute(fogPositions, 3));

const fogMaterial = new THREE.PointsMaterial({
    alphaMap: textureLoader.load('textures/3.png'),
    alphaTest:  0.13,
    color: 0x151729,
    size: 1,
    transparent: true,
    opacity: 0.2,
    depthWrite: false,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
});

const fogPoints = new THREE.Points(fogGeometry, fogMaterial);
scene.add(fogPoints);

/**
 * Lights
 */
// Ambient light
const ambientLight = new THREE.AmbientLight('#b9d5ff', 0.3)
scene.add(ambientLight)

// Directional light (sun light)
const sunLight = new THREE.DirectionalLight('#ffffff', 1.2)
sunLight.position.set(10, 10, 5)
scene.add(sunLight)

// Door light
const doorLight = new THREE.PointLight('#ff7d46', 1, 7)
doorLight.position.set(0, 2.2, 2.7)
house.add(doorLight)

/**
 * Solar Eclipse System
 */
let eclipseProgress = 0

// Create sun with better visibility
const sunCorona = new THREE.Mesh(
    new THREE.SphereGeometry(2, 32, 32),
    new THREE.MeshBasicMaterial({
        color: 0xffff00,
        transparent: true,
        opacity: 0.6,
        fog: false
    })
)
const sunMain = new THREE.Mesh(
    new THREE.SphereGeometry(1.5, 32, 32),
    new THREE.MeshStandardMaterial({
        color: 0xffff00,
        emissive: 0xffff00,
        fog: false
    })
)
const sunGroup = new THREE.Group()
sunGroup.add(sunCorona, sunMain)
sunGroup.position.set(20, 15, -20)
scene.add(sunGroup)

// Create moon for eclipse
const moon = new THREE.Mesh(
    new THREE.SphereGeometry(1.8, 32, 32),
    new THREE.MeshStandardMaterial({
        color: 0x333333,
        roughness: 0.9,
        fog: false
    })
)
moon.position.set(25, 15, -20)
scene.add(moon)

// Eclipse control function
function updateEclipse() {
    // Moon positions for eclipse stages
    const startPos = new THREE.Vector3(25, 15, -20)   // Start position
    const partialPos = new THREE.Vector3(21.5, 15, -20) // Partial eclipse
    const fullPos = new THREE.Vector3(20, 15, -20)    // Full eclipse
    const endPos = new THREE.Vector3(15, 15, -20)     // End position
    
    // Smooth moon movement through eclipse stages
    if (eclipseProgress < 0.3) {
        moon.position.lerpVectors(startPos, partialPos, eclipseProgress / 0.3)
    } else if (eclipseProgress < 0.6) {
        moon.position.lerpVectors(partialPos, fullPos, (eclipseProgress - 0.3) / 0.3)
    } else {
        moon.position.lerpVectors(fullPos, endPos, (eclipseProgress - 0.6) / 0.4)
    }
    
    // Calculate eclipse strength based on moon-sun distance
    const sunMoonDistance = moon.position.distanceTo(sunGroup.position)
    const eclipseStrength = Math.max(0, 1 - (sunMoonDistance / 5))
    
    // Dynamic lighting changes
    if (eclipseProgress < 0.3) {
        // Normal to partial eclipse
        const factor = eclipseProgress / 0.3
        sunLight.intensity = 1.2 - factor * 0.9
        ambientLight.intensity = 0.3 - factor * 0.2
        
    } else if (eclipseProgress < 0.6) {
        // Partial to full eclipse
        const factor = (eclipseProgress - 0.3) / 0.3
        sunLight.intensity = 0.3 - factor * 0.28
        ambientLight.intensity = 0.1 - factor * 0.09
        
    } else {
        // Full eclipse to end
        const factor = (eclipseProgress - 0.6) / 0.4
        sunLight.intensity = 0.02 + factor * 1.18
        ambientLight.intensity = 0.01 + factor * 0.29
    }
    
    // Door light becomes crucial during eclipse
    doorLight.intensity = 0.5 + eclipseStrength * 3
    
    // Update sun light position to follow sun
    sunLight.position.copy(sunGroup.position)
    
    // Dramatic sky color transitions
    const skyColor = new THREE.Color()
    if (eclipseProgress < 0.3) {
        const factor = eclipseProgress / 0.3
        skyColor.setHSL(0.6, 0.8, 0.8 - factor * 0.5) 
    } else if (eclipseProgress < 0.6) {
        const factor = (eclipseProgress - 0.3) / 0.3
        skyColor.setHSL(0.6, 0.6 - factor * 0.3, 0.3 - factor * 0.25) 
    } else {
        const factor = (eclipseProgress - 0.6) / 0.4
        skyColor.setHSL(0.6, 0.3 + factor * 0.3, 0.05 + factor * 0.75) 
    }
    scene.background = skyColor

    //Fog Color
    let fogColor = new THREE.Color();
    if (eclipseProgress < 0.3) {
        const factor = eclipseProgress / 0.3;
        fogColor.setHSL(0.6, 0.2 + 0.5 * factor, 0.72 - 0.45 * factor); // blue to dusk
    } else if (eclipseProgress < 0.6) {
        const factor = (eclipseProgress - 0.3) / 0.3;
        fogColor.setHSL(0.58, 0.35 - factor * 0.35, 0.27 - factor * 0.11); // dusk to dark
    } else {
        const factor = (eclipseProgress - 0.6) / 0.4;
        fogColor.setHSL(0.64, 0.12 + factor * 0.18, 0.14 + factor * 0.58); // dark to recovery
    }
    if (scene.fog) {
        scene.fog.color.copy(fogColor);
    }
    renderer.setClearColor(fogColor);
    
    // Sun visual effects
    if (eclipseProgress > 0.25 && eclipseProgress < 0.75) {
        // Corona effect during eclipse
        const coronaIntensity = Math.abs(eclipseProgress - 0.5) * 2
        sunCorona.material.color.setHex(0xff4500)
        sunCorona.material.opacity = 0.4 + coronaIntensity * 0.3
        sunMain.material.color.setHex(0xff2200)
    } else {
        // Normal sun appearance
        sunCorona.material.color.setHex(0xffff00)
        sunCorona.material.opacity = 0.6
        sunMain.material.color.setHex(0xffff00)
    }
    
    // Update shadow intensity based on eclipse
    updateEclipseShadows();
}

/**
 * Eclipse Shadow System
 */
function updateEclipseShadows() {
    // Shadow darkness follows eclipse progression
    const shadowIntensity = 1 - sunLight.intensity;
    
    // Adjust shadow camera based on eclipse
    if (eclipseProgress > 0.3 && eclipseProgress < 0.7) {
        // During eclipse, shadows become more dramatic
        sunLight.shadow.camera.left = -25;
        sunLight.shadow.camera.right = 25;
        sunLight.shadow.camera.top = 25;
        sunLight.shadow.camera.bottom = -25;
    } else {
        // Normal shadow settings
        sunLight.shadow.camera.left = -20;
        sunLight.shadow.camera.right = 20;
        sunLight.shadow.camera.top = 20;
        sunLight.shadow.camera.bottom = -20;
    }
    sunLight.shadow.camera.updateProjectionMatrix();
}

/**
 * Eclipse GUI Controls
 */
const eclipseFolder = gui.addFolder('Eclipse Controls')
eclipseFolder.add({ progress: 0 }, 'progress', 0, 1, 0.01)
    .name('Eclipse Progress')
    .onChange(value => {
        eclipseProgress = value
        updateEclipse()
    })

eclipseFolder.add({ normal: () => { eclipseProgress = 0; updateEclipse(); } }, 'normal').name('Normal Day')
eclipseFolder.add({ partial: () => { eclipseProgress = 0.3; updateEclipse(); } }, 'partial').name('Partial Eclipse')
eclipseFolder.add({ full: () => { eclipseProgress = 0.5; updateEclipse(); } }, 'full').name('Full Eclipse')
eclipseFolder.add({ end: () => { eclipseProgress = 1; updateEclipse(); } }, 'end').name('Eclipse End')

eclipseFolder.add({
    animate: () => {
        let progress = 0
        const animateEclipse = () => {
            progress += 0.005
            eclipseProgress = progress
            updateEclipse()
            if (progress < 1) requestAnimationFrame(animateEclipse)
        }
        animateEclipse()
    }
}, 'animate').name('▶️ Auto Animation')

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () => {
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.x = 4
camera.position.y = 2
camera.position.z = 5
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.setClearColor('#87CEEB') // Bright blue sky

// Enable shadows
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap

/**
 * Shadows
 */
// Lights casting shadows
sunLight.castShadow = true
doorLight.castShadow = true

// Objects casting shadows
walls1.castShadow = true
walls2.castShadow = true
walls3.castShadow = true
bush1.castShadow = true
bush2.castShadow = true
bush3.castShadow = true
bush4.castShadow = true

graves.children.forEach(grave => {
    grave.castShadow = true
})

// Objects receiving shadows
floor.receiveShadow = true

// Shadow optimization
sunLight.shadow.mapSize.width = 2048
sunLight.shadow.mapSize.height = 2048
sunLight.shadow.camera.far = 50
sunLight.shadow.camera.left = -20
sunLight.shadow.camera.right = 20
sunLight.shadow.camera.top = 20
sunLight.shadow.camera.bottom = -20

doorLight.shadow.mapSize.width = 512
doorLight.shadow.mapSize.height = 512
doorLight.shadow.camera.far = 7

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () => {
    const elapsedTime = clock.getElapsedTime()

    // Gentle sun animation
    sunGroup.rotation.y += 0.001
    sunCorona.scale.setScalar(1 + Math.sin(elapsedTime * 2) * 0.05)
    
    // Update sun position for proper lighting
    sunLight.position.copy(sunGroup.position)

    // Move particles super slow in a circle
    const fogPos = fogPoints.geometry.attributes.position.array;
    for (let i = 0; i < fogCount; i++) {
        fogAngles[i] += 0.0007; 
        fogPos[i * 3] = Math.cos(fogAngles[i]) * fogRadius[i];
        fogPos[i * 3 + 2] = Math.sin(fogAngles[i]) * fogRadius[i];
    }
    fogPoints.geometry.attributes.position.needsUpdate = true;

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

// Initialize eclipse system
updateEclipse()
tick()