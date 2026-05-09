const backCanvas = document.getElementById('canvas');
const ctxt = backCanvas.getContext('2d');

const wid = window.innerWidth;
const ht = window.innerHeight;


function setup() {
    backCanvas.style.width = wid;
    backCanvas.style.height = ht;

    let scale = window.devicePixelRatio;
    console.log(scale);
    backCanvas.width = wid * scale;
    backCanvas.height = ht * scale;

    ctxt.scale(scale, scale);
    street();
}

function street() {
    ctxt.fillStyle = 'black';

    ctxt.beginPath();
    ctxt.fillRect(0, 0, wid, ht);
    ctxt.stroke();

    ctxt.strokeStyle = 'white';
    ctxt.fillStyle = 'white'

    //line 1

    ctxt.beginPath();

    ctxt.fillRect((1 / 4) * wid, (1 / 10) * ht, (1 / 2) * wid, (1 / 10) * ht);

    ctxt.stroke();

    //line 2
    ctxt.beginPath();

    ctxt.fillRect((1 / 4) * wid, (3 / 10) * ht, (1 / 2) * wid, (1 / 10) * ht);

    ctxt.stroke();



    //line 3
    ctxt.beginPath();

    ctxt.fillRect((1 / 4) * wid, (5 / 10) * ht, (1 / 2) * wid, (1 / 10) * ht);

    ctxt.stroke();

    //line 4

    ctxt.beginPath();

    ctxt.fillRect((1 / 4) * wid, (7 / 10) * ht, (1 / 2) * wid, (1 / 10) * ht);

    ctxt.stroke();


    //line 5
    ctxt.beginPath();

    ctxt.fillRect((1 / 4) * wid, (9 / 10) * ht, (1 / 2) * wid, (1 / 10) * ht);

    ctxt.stroke();


}

window.addEventListener('load', setup);

//Web GL

let camera, scene, renderer, sphere, cylLA, cylLL, cylB, cylRA, cylRL;
let sphereGeometry, cylinderLAGeometry, cylinderLLGeometry, cylinderBGeometry, cylinderRAGeometry, cylinderRLGeometry, material, mesh;


function init() {
    scene = new THREE.Scene();
    let width = window.innerWidth;
    let height = window.innerHeight;

    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 25000);
    camera.position.set(-200, -100, 1000);
    scene.add(camera);

    let light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(1, 1, 1);
    scene.add(light);


    material = new THREE.MeshStandardMaterial({
        color: 0xe6e600
    });

   
    //head
    sphereGeometry = new THREE.SphereGeometry(100, 50, 50);
    sphere = new THREE.Mesh(sphereGeometry, material);
    sphere.position.y = 120;
    scene.add(sphere);

    //left arm
    cylinderLAGeometry = new THREE.CylinderGeometry(40, 40, 300, 32);
    let LAMaterial = new THREE.MeshStandardMaterial({
        color: 0xffcccc
    });
    cylLA = new THREE.Mesh(cylinderLAGeometry, LAMaterial);
    cylLA.position.y = -120;
    cylLA.position.x = -120;
    cylLA.rotation.z = -Math.PI / 4;


    scene.add(cylLA);


    //left leg
    cylinderLLGeometry = new THREE.CylinderGeometry(40, 40, 300, 32);
    let LLMaterial = new THREE.MeshStandardMaterial({
        color: 0xffcc00
    });

    cylLL = new THREE.Mesh(cylinderLLGeometry, LLMaterial);
    cylLL.position.y = -380;
    cylLL.position.x = -60;
    cylLL.rotation.z = -Math.PI / 7;
    scene.add(cylLL);
    //body
    cylinderBGeometry = new THREE.CylinderGeometry(40, 40, 300, 32);
    let BMaterial = new THREE.MeshStandardMaterial({
        color: 0x66ff66
    });

    cylB = new THREE.Mesh(cylinderBGeometry, BMaterial);
    cylB.position.y = -120;
    cylB.position.x = 0;
    scene.add(cylB);
    //right arm
    cylinderRAGeometry = new THREE.CylinderGeometry(40, 40, 300, 32);
    let RAMaterial = new THREE.MeshStandardMaterial({
        color: 0x0066ff
    });

    cylRA = new THREE.Mesh(cylinderRAGeometry, RAMaterial);
    cylRA.position.y = -100;
    cylRA.position.x = 120;
    cylRA.rotation.z = Math.PI / 4;
    scene.add(cylRA);
    //right leg
    cylinderRLGeometry = new THREE.CylinderGeometry(40, 40, 300, 32);
    let RLMaterial = new THREE.MeshStandardMaterial({
        color: 0xcc66ff
    });

    cylRL = new THREE.Mesh(cylinderRLGeometry, RLMaterial);
    cylRL.position.y = -380;
    cylRL.position.x = 60;
    cylRL.rotation.z = Math.PI / 7;
    scene.add(cylRL);
    //all together???
    //const group = new THREE.Group();
    //group.add( sphereGeometry );
    //group.add( cylinderLAGeometry );
    //group.add(cylinderLLGeometry);
    //group.add(cylinderBGeometry);
    //group.add(cylinderRAGeometry);
    //group.add(cylinderRLGeometry);
    //
    //scene.add( group );

    renderer = new THREE.WebGLRenderer({
        alpha: 1,
        antialias: true
    });
    renderer.setSize(width, height);



    document.body.appendChild(renderer.domElement);
    renderer.render(scene, camera);
    console.log("init reached");

}

function animate() {
    requestAnimationFrame(animate);
    sphere.rotation.z += 0.01;
    cylLA.rotation.z += 0.01;
    cylLL.rotation.z += 0.01;
    cylB.rotation.z += 0.01;
    cylRA.rotation.z += 0.01;
    cylRL.rotation.z += 0.01;

    renderer.render(scene, camera);

}
init();
animate();


