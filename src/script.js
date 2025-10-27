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

// Bricks textures
const bricksColorTexture = textureLoader.load('/textures/bricks/color.jpg')
const bricksAmbientOcclusionTexture = textureLoader.load('/textures/bricks/ambientOcclusion.jpg')
const bricksNormalTexture = textureLoader.load('/textures/bricks/normal.jpg')
const bricksRoughnessTexture = textureLoader.load('/textures/bricks/roughness.jpg')

// Grass textures
const grassColorTexture = textureLoader.load('/textures/grass/color.jpg')
const grassAmbientOcclusionTexture = textureLoader.load('/textures/grass/ambientOcclusion.jpg')
const grassNormalTexture = textureLoader.load('/textures/grass/normal.jpg')
const grassRoughnessTexture = textureLoader.load('/textures/grass/roughness.jpg')

// Configure grass textures to repeat
grassColorTexture.repeat.set(8, 8)
grassAmbientOcclusionTexture.repeat.set(8, 8)
grassNormalTexture.repeat.set(8, 8)
grassRoughnessTexture.repeat.set(8, 8)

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
const walls = new THREE.Mesh(
    new THREE.BoxGeometry(4, 2.5, 4),
    new THREE.MeshStandardMaterial({
        map: bricksColorTexture,
        aoMap: bricksAmbientOcclusionTexture,
        normalMap: bricksNormalTexture,
        roughnessMap: bricksRoughnessTexture
    })
)
walls.position.y = 1.25
walls.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(walls.geometry.attributes.uv.array, 2))
house.add(walls)

// Roof
const roof = new THREE.Mesh(
    new THREE.ConeGeometry(3.5, 1, 4),
    new THREE.MeshStandardMaterial({ color: '#b35f45' })
)
roof.rotation.y = Math.PI * 0.25
roof.position.y = 2.5 + 0.5
house.add(roof)

// Door
const door = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 2.2, 100, 100),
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
door.position.y = 1
door.position.z = 2 + 0.01
door.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(door.geometry.attributes.uv.array, 2))
house.add(door)

// Bushes
const bushGeometry = new THREE.SphereGeometry(1, 16, 16)
const bushMaterial = new THREE.MeshStandardMaterial({ color: '#89c854' })

const bush1 = new THREE.Mesh(bushGeometry, bushMaterial)
bush1.scale.set(0.5, 0.5, 0.5)
bush1.position.set(0.8, 0.2, 2.2)

const bush2 = new THREE.Mesh(bushGeometry, bushMaterial)
bush2.scale.set(0.25, 0.25, 0.25)
bush2.position.set(1.4, 0.1, 2.1)

const bush3 = new THREE.Mesh(bushGeometry, bushMaterial)
bush3.scale.set(0.4, 0.4, 0.4)
bush3.position.set(-0.8, 0.1, 2.2)

const bush4 = new THREE.Mesh(bushGeometry, bushMaterial)
bush4.scale.set(0.15, 0.15, 0.15)
bush4.position.set(-1, 0.05, 2.6)

house.add(bush1, bush2, bush3, bush4)

/**
 * Graves
 */
const graves = new THREE.Group()
scene.add(graves)

const graveGeometry = new THREE.BoxGeometry(0.6, 0.8, 0.2)
const graveMaterial = new THREE.MeshStandardMaterial({ color: '#b2b6b1' })

for(let i = 0; i < 50; i++) {
    const angle = Math.random() * Math.PI * 2
    const radius = 3 + Math.random() * 6
    const x = Math.cos(angle) * radius
    const z = Math.sin(angle) * radius

    const grave = new THREE.Mesh(graveGeometry, graveMaterial)
    grave.position.set(x, 0.3, z)
    grave.rotation.z = (Math.random() - 0.5) * 0.4
    grave.rotation.y = (Math.random() - 0.5) * 0.4
    
    graves.add(grave)
}

/**
 * Floor
 */
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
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
        opacity: 0.6
    })
)
const sunMain = new THREE.Mesh(
    new THREE.SphereGeometry(1.5, 32, 32),
    new THREE.MeshBasicMaterial({
        color: 0xffff00,
        emissive: 0xffff00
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
        roughness: 0.9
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
walls.castShadow = true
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