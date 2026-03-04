import type { IntegrationIconType } from "@/types/integration.types"

const IMG_2 = "https://framerusercontent.com/images/qMGqgg7fcxVsSfRvUYFbfZ1fVxE.png?width=455&height=476"
const IMG_3 = "https://framerusercontent.com/images/ya1Ki8apcD5chKEopqTgx0v2OU.png?width=660&height=660"
const IMG_4 = "https://framerusercontent.com/images/VMEaLbIAn2wqXxQVtJzTsQPomqg.png?width=512&height=512"
const IMG_5 = "https://framerusercontent.com/images/mPdjsbMyHYgUqRGovzpmzpE64.png?width=289&height=267"
const IMG_6 = "https://framerusercontent.com/images/ImqjsWOEttlFkvAaymtXxTaaDf0.png?width=512&height=512"
const IMG_7 = "https://framerusercontent.com/images/w89lnPXzPq5HLEB0pb8G6N0zqVc.png?width=118&height=131"
const IMG_8 = "https://framerusercontent.com/images/FvajenQKWnoU1A42FCA09d9I3g.png?width=256&height=256"
const IMG_10 = "https://framerusercontent.com/images/AmY95qWYEiJlJGQeMmeBeLZKF4.png?width=364&height=358"

export const INTEGRATION_ICONS: IntegrationIconType[] = [
  {
    num: 1,
    content: (
      <div className="sc-icon-inner">
        <svg viewBox="0 0 101 101" width="100%" height="100%">
          <use href="#svg710503695_13396" />
        </svg>
      </div>
    ),
  },
  {
    num: 2,
    content: (
      <div className="sc-icon-inner">
        <img src={IMG_2} alt="" style={{ padding: "15px" }} />
      </div>
    ),
  },
  {
    num: 3,
    content: (
      <div className="sc-icon-inner">
        <img src={IMG_3} alt="" />
      </div>
    ),
  },
  {
    num: 4,
    content: (
      <div className="sc-icon-inner">
        <img src={IMG_4} alt="" style={{ padding: "15px" }} />
      </div>
    ),
  },
  {
    num: 5,
    content: (
      <div className="sc-icon-inner">
        <img src={IMG_5} alt="" style={{ padding: "15px" }} />
      </div>
    ),
  },
  {
    num: 6,
    content: (
      <div className="sc-icon-inner">
        <img src={IMG_6} alt="" style={{ padding: "15px" }} />
      </div>
    ),
  },
  {
    num: 7,
    content: (
      <div className="sc-icon-inner">
        <img src={IMG_7} alt="" style={{ padding: "10px" }} />
      </div>
    ),
  },
  {
    num: 8,
    content: (
      <div className="sc-icon-inner">
        <img src={IMG_8} alt="" style={{ padding: "15px" }} />
      </div>
    ),
  },
  {
    num: 9,
    content: (
      <div className="sc-icon-inner">
        <svg viewBox="0 0 101 101" width="100%" height="100%">
          <use href="#svg2053449892_3668" />
        </svg>
      </div>
    ),
  },
  {
    num: 10,
    content: (
      <div className="sc-icon-inner">
        <img src={IMG_10} alt="" style={{ padding: "15px", borderRadius: "20px" }} />
      </div>
    ),
  },
]
