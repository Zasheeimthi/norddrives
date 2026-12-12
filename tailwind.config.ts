export default {
  content:['./src/**/*.{ts,tsx}'],
  theme:{extend:{colors:Object.fromEntries(
    ['carbon','graphite','orange','arctic','silver','white'].map(key=>[key,'var(--'+key+')'])
  ),fontFamily:{display:['var(--display)'],sans:['var(--body)']}}}
};
