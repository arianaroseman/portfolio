import React from "react";
import "./styles/GraphicDesign.css";
import StfuGraphic from "./images/stfugraphic.png";
import SwitchedOnRecordsGraphic from "./images/switchedonrecordsgraphic.png";
import CdGraphic from "./images/cdgraphic.png";

// width / height of each image. Used as each item's flex-grow so every
// graphic in the row renders at the same height.
const GRAPHICS = [
	{
		id: "stfu",
		src: StfuGraphic,
		alt: "Eye chart event poster: Shut the fuck up! Kevin Aviance, Kandimilk, Broadway NYC",
		width: 757,
		height: 1541,
	},
	{
		id: "switched-on-records",
		src: SwitchedOnRecordsGraphic,
		alt: "Switched On Records logo",
		width: 1210,
		height: 1514,
	},
	{
		id: "cd",
		src: CdGraphic,
		alt: "Circuit-trace lettering graphic",
		width: 1122,
		height: 1520,
	},
];

const totalAspect = GRAPHICS.reduce((sum, g) => sum + g.width / g.height, 0);

const GraphicDesign = () => {
	return (
		<div className="graphicdesign-container">
			<div
				className="graphicdesign-stage"
				style={{ "--total-aspect": totalAspect, "--count": GRAPHICS.length }}
			>
				{GRAPHICS.map(({ id, src, alt, width, height }) => (
					<figure
						key={id}
						className="graphicdesign-item"
						style={{ "--aspect": width / height }}
					>
						<img
							src={src}
							alt={alt}
							width={width}
							height={height}
							className="graphicdesign-image"
						/>
					</figure>
				))}
			</div>
		</div>
	);
};

export default GraphicDesign;
