import { useEffect } from "react";
import { useVideoPlayer, VideoView } from "expo-video";

const VideoPlayer = ({ uri, className, contentFit = "contain", onFinish }) => {
	const player = useVideoPlayer(uri, (videoPlayer) => {
		videoPlayer.play();
	});

	useEffect(() => {
		const subscription = player.addListener("playToEnd", () => {
			onFinish?.();
		});

		return () => {
			subscription.remove();
		};
	}, [player, onFinish]);

	return (
		<VideoView
			player={player}
			className={className}
			contentFit={contentFit}
			nativeControls
		/>
	);
};

export default VideoPlayer;
