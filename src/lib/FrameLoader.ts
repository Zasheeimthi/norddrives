// Prioritize the current frame after a seek. Bound both downloads and retained images.
export class FrameLoader {
  private cache = new Map<number,HTMLImageElement>();
  private pending = new Map<number,HTMLImageElement>();
  private failed = new Set<number>();
  private wanted:number[] = [];
  private current = 0;
  private direction = 1;

  constructor(private directory:string, private count:number, private compact:boolean,
    private draw:(image:HTMLImageElement)=>void) {}

  seek(index:number) {
    this.direction = Math.sign(index-this.current) || this.direction;
    this.current = index;
    const offsets = this.compact ? [0,1,-1,2] : [0,1,-1,2,3,-2,4];
    this.wanted = offsets.map(n=>index+n*this.direction).filter(n=>n>=0 && n<this.count);
    for (const key of this.cache.keys()) {
      if (!this.wanted.includes(key)) this.cache.delete(key);
    }
    const hit = this.cache.get(index);
    if (hit) this.draw(hit);
    this.pump();
  }

  private pump() {
    for (const key of this.wanted) {
      if (this.pending.size >= (this.compact ? 2 : 3)) break;
      if (this.pending.has(key) || this.cache.has(key) || this.failed.has(key)) continue;
      const image = new Image();
      image.decoding = 'async';
      this.pending.set(key,image);
      image.onload = () => {
        this.pending.delete(key);
        if (this.wanted.includes(key)) this.cache.set(key,image);
        if (key===this.current) this.draw(image);
        this.pump();
      };
      image.onerror = () => {
        this.pending.delete(key);
        this.failed.add(key);
        this.pump();
      };
      image.src = this.directory+'/'+String(key).padStart(5,'0')+'.webp';
    }
  }

  dispose() {
    for (const image of this.pending.values()) {
      image.onload = image.onerror = null;
      image.removeAttribute('src');
    }
    this.pending.clear();
    this.cache.clear();
  }
}
