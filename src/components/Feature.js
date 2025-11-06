import { storyblokEditable } from "@storyblok/react";

const Feature = ({ blok }) => {
  // console logs twice because of React.StrictMode in index.js
  console.log(blok)
  return (<div {...storyblokEditable(blok)} className="column feature">
    {blok.name}
  </div>
)};

export default Feature;
