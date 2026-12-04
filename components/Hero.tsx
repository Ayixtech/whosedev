import Image from 'next/image';
import Typed from './Typed';
import IntroLogo from './IntroLogo';
import PlateField from './PlateField';

const SHOT = '/images/whosedevImg.jpeg'; // <- your file name in /public
const W = 1526, H = 1021;            // <- your screenshot's real pixel size

export default function Hero() {
  return (
    <div id="top" className="dv">
      <div className="w dv-bgwrap ">
         {/* <PlateField /> */}
        <span className="pill"><i className="dot" /><b>Built for your control</b> &nbsp;Local AI. Cloud optional.</span>
        <div className="dv-top">
          <div>
            <IntroLogo />
           <Typed />
            <p className="dv-lead">Build, refactor and debug in a privacy-first AI editor. Choose your models. Review the changes. Keep control.</p>
            <div className="cta">
              <a className="btn p" href="#cta">Download for Linux <span aria-hidden="true">↗</span></a>
              <a className="btn" href="#demo">See how it works</a>
            </div>
          </div>
          <aside className="dv-teaser">
            <span className="dv-badge">Local AI. Cloud optional.</span>
            <b>Local models with Ollama</b>
            <small>Free version available</small>
          </aside>
        </div>
      </div>

      <div className="dv-stage">
        <PlateField />
        <i className="dv-tile t1" data-par="0.12" /><i className="dv-tile t2" data-par="-0.1"/><i className="dv-tile t3" data-par="0.18" /><i className="dv-tile t4"  data-par="-0.14" />
        <div className="dv-win" data-par="0.12" >
          <Image src={SHOT} alt="The WhoseDev editor" width={W} height={H} priority sizes="(max-width:960px) 100vw, 1160px" />
        </div>
        <div className="fc dv-fc1">
          <div className="fc-h">WhoseDev · Review <small>Privacy protected</small></div>
          <div className="fcode"><div className="rm">- return &lt;p&gt;Hello&lt;/p&gt;;</div><div className="ad">+ return &lt;YourNextIdea /&gt;;</div></div>
          <div className="fchk">Review project context</div>
          <div className="fchk">Prepare proposed changes</div>
        </div>
        <div className="fc dv-fc2">
          <div className="fc-h">Protection summary <small>Privacy protected</small></div>
          <div className="fl">apiKey: <span className="ph">&lt;API_KEY_1&gt;</span></div>
          <div className="fl">owner: <span className="ph">&lt;EMAIL_1&gt;</span></div>
        </div>
      </div>
    </div>
  );
}