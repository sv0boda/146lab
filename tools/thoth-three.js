// Bundle with three@0.180.0 and esbuild from the repository root
// esbuild tools/thoth-three.js --bundle --minify --format=esm --outfile=thoth/three-180.js
export {CanvasTexture, DirectionalLight, DoubleSide, Group, HemisphereLight, Mesh,
 MeshBasicMaterial, OrthographicCamera, PCFSoftShadowMap, PMREMGenerator, PlaneGeometry,
 SRGBColorSpace, Scene, WebGLRenderer} from 'three';
export {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
export {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
export {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
