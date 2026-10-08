/** Resolve old Google Sheets image paths after public assets were grouped. */
const legacyFolders = {
  church: [
    'hero-church.png', 'church1.png', 'church1.webp', 'church-pic.jpg',
    'church-pic2.jpg', 'church-pic3.jpg', 'church-pic4.jpg',
    'church-pic5.jpg', 'inside church.jpg',
  ],
  clergy: [
    'church-father-together.jpg', 'church-father2.jpg',
    'church-father3.jpg', 'main-church-father.jpg',
  ],
  community: [
    'communitity.jpg', 'communitity2.jpg', 'communitity3.jpg',
    'communitity4.jpg', 'communitity5.jpg', 'communitity6.jpg',
    'communitity7.jpg', 'communitity8.jpg', 'communitity9.jpg',
    'communitity10.jpg', 'running.jpg', 'running2.jpg',
  ],
  ministries: [
    'deacons.jpg', 'Mahlet.jpg', 'Mahlet2.jpg', 'Mahlet3.jpg',
    'Mahlet4.jpg', 'Sunday School.jpg', 'Sunday School2.jpg',
    'Sunday School3.jpg', 'Sunday School4.jpg', 'Sunday School5.jpg',
    'Sunday School6.jpg', 'Sunday School7.jpg',
  ],
  decorative: [
    '9af15841-4cc0-4c87-8725-72c2e3d98189.png',
    'angels winged cherub faces-Photoroom.png', 'hero-angels.webp',
    'image-Photoroom (25).png', 'kidane_meheret-new.jpg',
  ],
} as const;

const legacyPathToFolder = new Map<string, string>(
  Object.entries(legacyFolders).flatMap(([folder, files]) =>
    files.map((file) => [file, folder] as const)),
);

export function currentPublicImagePath(path: string): string {
  const heritage = /^\/art\/([^?#]+)([?#].*)?$/.exec(path);
  if (heritage) return `/images/heritage/${heritage[1]}${heritage[2] ?? ''}`;

  const parish = /^\/pics\/([^?#]+)([?#].*)?$/.exec(path);
  if (!parish) return path;
  const [, relativePath, suffix = ''] = parish;
  if (relativePath.includes('/')) return `/images/parish/${relativePath}${suffix}`;

  let file: string;
  try {
    file = decodeURIComponent(relativePath);
  } catch {
    return path;
  }

  const folder = legacyPathToFolder.get(file);
  return folder ? `/images/parish/${folder}/${file}${suffix}` : path;
}
