// Um padrao Comportamental que define duas entidades: Um Subject e um Observer. A ideia é criar uma comunicação PUSH based, ao invés de PULL based.
// Isso quer dizer que ao invés dos Observers constantemente verificarem se o Subject mudou, o Subject notifica os Observers assim que ele mudar.

interface Subject {
  subscribers: Observer[];
  subscribe(observer: Observer): void;
  unsubscribe(observer: Observer): void;
  notify(): void;
}

interface Observer {
  id: number;
  update(message: string): void;
}

class Video {
  title: string;
  constructor(title: string) {
    this.title = title;
  }
}

class YouTubeChannel implements Subject {
  subscribers: Observer[];
  videos: Video[];

  constructor() {
    this.subscribers = [];
    this.videos = [];
  }

  subscribe(observer: Observer): void {
    this.subscribers.includes(observer)
      ? console.log("You're already subscribed")
      : this.subscribers.push(observer);
  }

  unsubscribe(observer: Observer): void {
    const index = this.subscribers.indexOf(observer);
    index === -1
      ? console.log("Subscriber not found")
      : this.subscribers.splice(index, 1);
  }

  notify(): void {
    this.subscribers.forEach((sub) =>
      sub.update(
        `New video available: ${this.videos[this.videos.length - 1].title}`
      )
    );
  }

  uploadVideo(videoTitle: string) {
    this.videos.push(new Video(videoTitle));
    this.notify();
  }
}

class Viewer implements Observer {
  id: number;

  constructor(id: number) {
    this.id = id;
  }

  update(message: string): void {
    console.log(message);
  }
}

const ytChannel = new YouTubeChannel();

const sub1 = new Viewer(1);
const sub2 = new Viewer(2);
const sub3 = new Viewer(3);

ytChannel.subscribe(sub1);
ytChannel.subscribe(sub2);
ytChannel.subscribe(sub3);

ytChannel.uploadVideo("How to configure Linux");
