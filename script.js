let filters={
    brightness:{
        value: 100,
        min:0,
        max:200,
        // max:2000,
        unit:"%",
    },
    contrast:{
        value: 100,
        min:0,
        max:200,
        unit:"%"
    },
    saturation:{
        value: 100,
        min:0,
        max:200,
        unit:"%"
    },
    hueRotation:{
        value: 0,
        min:0,
        max:360,
        unit:"deg"
    },
    blur:{
        value: 0,
        min:0,
        max:20,
        // max:200,
        unit:"px"
    },
    grayscale:{
        value: 0,
        min:0,
        max:100,
        unit:"%"
    },
    sepia:{
        value: 0,
        min:0,
        max:100,
        unit:"%"
    },
    opacity:{
        value: 100,
        min:0,
        max:100,
        unit:"%"
    },
    invert:{
        value: 0,
        min:0,
        max:100,
        unit:"%"
    },
};
const presets = {
    normal: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    vintage: {
        brightness: 105,
        contrast: 90,
        saturation: 80,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 35,
        opacity: 100,
        invert: 0
    },

    oldSchool: {
        brightness: 105,
        contrast: 85,
        saturation: 65,
        hueRotation: 0,
        blur: 0,
        grayscale: 10,
        sepia: 45,
        opacity: 100,
        invert: 0
    },

    drama: {
        brightness: 90,
        contrast: 150,
        saturation: 115,
        hueRotation: 0,
        blur: 0,
        grayscale: 15,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    blackAndWhite: {
        brightness: 105,
        contrast: 115,
        saturation: 0,
        hueRotation: 0,
        blur: 0,
        grayscale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    warm: {
        brightness: 105,
        contrast: 105,
        saturation: 115,
        hueRotation: 5,
        blur: 0,
        grayscale: 0,
        sepia: 15,
        opacity: 100,
        invert: 0
    },

    cool: {
        brightness: 100,
        contrast: 105,
        saturation: 105,
        hueRotation: 180,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    faded: {
        brightness: 110,
        contrast: 80,
        saturation: 70,
        hueRotation: 0,
        blur: 0,
        grayscale: 5,
        sepia: 10,
        opacity: 100,
        invert: 0
    },

    cinematic: {
        brightness: 90,
        contrast: 130,
        saturation: 90,
        hueRotation: 0,
        blur: 0,
        grayscale: 5,
        sepia: 8,
        opacity: 100,
        invert: 0
    },

    vivid: {
        brightness: 105,
        contrast: 115,
        saturation: 160,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    soft: {
        brightness: 110,
        contrast: 85,
        saturation: 90,
        hueRotation: 0,
        blur: 1,
        grayscale: 0,
        sepia: 5,
        opacity: 100,
        invert: 0
    },

    dramatic: {
        brightness: 85,
        contrast: 170,
        saturation: 120,
        hueRotation: 0,
        blur: 0,
        grayscale: 10,
        sepia: 5,
        opacity: 100,
        invert: 0
    },

    fadedFilm: {
        brightness: 108,
        contrast: 75,
        saturation: 75,
        hueRotation: 0,
        blur: 0,
        grayscale: 8,
        sepia: 25,
        opacity: 100,
        invert: 0
    },

    sepia: {
        brightness: 105,
        contrast: 100,
        saturation: 80,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 100,
        opacity: 100,
        invert: 0
    },

    highContrast: {
        brightness: 100,
        contrast: 180,
        saturation: 110,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    matte: {
        brightness: 105,
        contrast: 80,
        saturation: 85,
        hueRotation: 0,
        blur: 0,
        grayscale: 3,
        sepia: 8,
        opacity: 100,
        invert: 0
    },

    noir: {
        brightness: 90,
        contrast: 160,
        saturation: 0,
        hueRotation: 0,
        blur: 0,
        grayscale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    dreamy: {
        brightness: 115,
        contrast: 80,
        saturation: 90,
        hueRotation: 5,
        blur: 2,
        grayscale: 0,
        sepia: 5,
        opacity: 100,
        invert: 0
    },

    retro: {
        brightness: 105,
        contrast: 95,
        saturation: 75,
        hueRotation: 350,
        blur: 0,
        grayscale: 5,
        sepia: 35,
        opacity: 100,
        invert: 0
    },

    punchy: {
        brightness: 100,
        contrast: 140,
        saturation: 145,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    negative: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 100
    }
};
const filtersContainer= document.querySelector(".filters");
const imgcanvas= document.querySelector("#img-canvas");
const imginp= document.querySelector("#image-input");

const resetbtn=document.querySelector("#reset-btn")
const downloadbtn=document.querySelector("#download-btn")
const presetscontainer= document.querySelector(".presets");

const canvasCtx=imgcanvas.getContext("2d");

let image=null;



function createFilterElements(name,value,min,max){
    const div=document.createElement("div");
    div.classList.add("filter");

    const input=document.createElement("input");
    input.type="range";
    input.min=min;
    input.max=max;
    input.value=value
    input.id=name;

    const p=document.createElement("p");
    p.innerText=name;

    div.appendChild(p)
    div.appendChild(input)
    // filtersContainer.appendChild(div);
    input.addEventListener("input",(event)=>{
        // console.log(input.value);
        // console.log(console.log(filters))
        // console.log(name);
        filters[name].value=input.value
        // console.log(name,filters[name])
        applyFilter();
    })
    return div;
}

function createFilters(){
Object.keys(filters).forEach(function(filter){
    // console.log(filters[filter]);
    // console.log(filter,filters[filter]);
    // console.log(filters["brightness"]);
    const filterElement=createFilterElements(filter,filters[filter].value,filters[filter].min,filters[filter].max);
    filtersContainer.appendChild(filterElement);

})}
createFilters()
imginp.addEventListener("change",(event)=>{
    // console.dir(event)
    // console.log("event fire");
    filtersContainer.innerHTML="";

        filters={
    brightness:{
        value: 100,
        min:0,
        max:200,
        unit:"%",
    },
    contrast:{
        value: 100,
        min:0,
        max:200,
        unit:"%"
    },
    saturation:{
        value: 100,
        min:0,
        max:200,
        unit:"%"
    },
    hueRotation:{
        value: 0,
        min:0,
        max:360,
        unit:"deg"
    },
    blur:{
        value: 0,
        min:0,
        max:20,
        unit:"px"
    },
    grayscale:{
        value: 0,
        min:0,
        max:100,
        unit:"%"
    },
    sepia:{
        value: 0,
        min:0,
        max:100,
        unit:"%"
    },
    opacity:{
        value: 100,
        min:0,
        max:100,
        unit:"%"
    },
    invert:{
        value: 0,
        min:0,
        max:100,
        unit:"%"
    },
}
    createFilters()
    const file=event.target.files[0];
    const imgPlaceholder=document.querySelector(".placeholder");
    imgcanvas.style.display="block";
    imgPlaceholder.style.display="none";
    // console.dir(file);
    const img=new Image();
    img.onload=()=>{
        image=img;
        imgcanvas.width=img.width;
        imgcanvas.height=img.height;
            filters={
    brightness:{
        value: 100,
        min:0,
        max:200,
        unit:"%",
    },
    contrast:{
        value: 100,
        min:0,
        max:200,
        unit:"%"
    },
    saturation:{
        value: 100,
        min:0,
        max:200,
        unit:"%"
    },
    hueRotation:{
        value: 0,
        min:0,
        max:360,
        unit:"deg"
    },
    blur:{
        value: 0,
        min:0,
        max:20,
        unit:"px"
    },
    grayscale:{
        value: 0,
        min:0,
        max:100,
        unit:"%"
    },
    sepia:{
        value: 0,
        min:0,
        max:100,
        unit:"%"
    },
    opacity:{
        value: 100,
        min:0,
        max:100,
        unit:"%"
    },
    invert:{
        value: 0,
        min:0,
        max:100,
        unit:"%"
    },
}
        applyFilter()
    }
    img.src=URL.createObjectURL(file)
})
function applyFilter(){
    canvasCtx.clearRect(0,0,imgcanvas.width, imgcanvas.height)
    // canvasCtx.filter="blur(10px)";
     canvasCtx.filter = `
        brightness(${filters.brightness.value}${filters.brightness.unit})
        contrast(${filters.contrast.value}${filters.contrast.unit})
        saturate(${filters.saturation.value}${filters.saturation.unit})
        hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
        blur(${filters.blur.value}${filters.blur.unit})
        grayscale(${filters.grayscale.value}${filters.grayscale.unit})
        sepia(${filters.sepia.value}${filters.sepia.unit})
        opacity(${filters.opacity.value}${filters.opacity.unit})
        invert(${filters.invert.value}${filters.invert.unit})
    
    `.trim();
    canvasCtx.drawImage(image,0,0)

}

resetbtn.addEventListener("click",()=>{
    filters={
    brightness:{
        value: 100,
        min:0,
        max:200,
        unit:"%",
    },
    contrast:{
        value: 100,
        min:0,
        max:200,
        unit:"%"
    },
    saturation:{
        value: 100,
        min:0,
        max:200,
        unit:"%"
    },
    hueRotation:{
        value: 0,
        min:0,
        max:360,
        unit:"deg"
    },
    blur:{
        value: 0,
        min:0,
        max:20,
        unit:"px"
    },
    grayscale:{
        value: 0,
        min:0,
        max:100,
        unit:"%"
    },
    sepia:{
        value: 0,
        min:0,
        max:100,
        unit:"%"
    },
    opacity:{
        value: 100,
        min:0,
        max:100,
        unit:"%"
    },
    invert:{
        value: 0,
        min:0,
        max:100,
        unit:"%"
    },
}
applyFilter();
filtersContainer.innerHTML="";
createFilters()
})
downloadbtn.addEventListener("click",()=>{
    const link=document.createElement("a");
    link.download="edited-image.png";
    link.href=imgcanvas.toDataURL();
    link.click();
})
Object.keys(presets).forEach(presetname=>{
    const presetbtn=document.createElement("button");
    // presetbtn.classList.add("preset-btn btn");
    presetbtn.classList.add("btn");
    presetbtn.innerText=presetname;

    presetscontainer.appendChild(presetbtn);

    presetbtn.addEventListener("click",()=>{
        const preset =presets[presetname];
        Object.keys(preset).forEach(filtername=>{
            filters[filtername].value=preset[filtername];
            applyFilter();
            filtersContainer.innerHTML="";
            createFilters()
        })
    })
})
