const stars = [
  [7, 18, 1], [16, 71, 1.5], [24, 28, 1], [31, 83, 1], [39, 13, 1.5],
  [48, 71, 1], [57, 22, 1], [63, 88, 1.5], [72, 14, 1], [81, 69, 1],
  [92, 26, 1.5], [88, 48, 1], [11, 48, 1], [27, 55, 1], [68, 51, 1],
  [52, 43, 1.5], [96, 82, 1], [4, 88, 1], [35, 40, 1], [77, 91, 1],
]

export default function SpaceBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_47%,rgba(75,41,151,0.15),transparent_35%),radial-gradient(ellipse_at_15%_20%,rgba(19,116,143,0.08),transparent_36%)]" />
      {stars.map(([left, top, size], index) => (
        <span
          key={index}
          className="absolute rounded-full bg-white/70"
          style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, opacity: index % 3 === 0 ? 0.8 : 0.42 }}
        />
      ))}
      <div className="absolute -right-36 top-1/4 size-[34rem] rounded-full bg-[#8957FF]/[0.07] blur-[120px] sm:size-[46rem]" />
    </div>
  )
}
