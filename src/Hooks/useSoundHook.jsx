import useSound from "use-sound";
import music from "../assets/sounds/mouse_click.mp3"

export default function useSoundHook() {

    const [playClick] = useSound(music)

    return {playClick}
}