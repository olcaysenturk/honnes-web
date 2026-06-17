import React, { Component, useEffect } from "react";
import { Media, Player, controls } from 'react-media-player'
const {
  PlayPause,
  CurrentTime,
  Progress,
  SeekBar,
  Duration,
  MuteUnmute,
  Volume,
  Fullscreen,
} = controls


const HomeSlider = ({ lang }) => {
  useEffect(() => {
    setTimeout(() => {
       document.querySelectorAll(".playPause")[0].click();
    }, 2000);
  }, [])
  


    return (
      <div className={"fullscreen-bg"}>
        <Media>
        <div className="media">
          <div className="media-player">
            <Player src={`/static/cdn/homepage-video-${lang}.mp4`} className={"vid"} loop poster={"/static/cdn/poster.png"} autoPlay={true} controls />
          </div>
          <div className="media-controls" style={{opacity: 0}}>
              <PlayPause className={"playPause"} />
              <CurrentTime />
              <Progress />
              <SeekBar />
              <Duration />
              <MuteUnmute />
              <Volume />
              <Fullscreen />
            </div>
        </div>
      </Media>
        <img src={"/static/cdn/images/down.png"} className={"down-arrow"} alt={""} />
      </div>
      
    );
}

export default HomeSlider;