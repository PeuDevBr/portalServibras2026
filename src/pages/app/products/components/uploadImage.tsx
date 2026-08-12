import { getDownloadURL, ref, uploadBytes } from 'firebase/storage'
import { Upload } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { storage } from '@/firebase.Config'

export function UploadImage({ setUrl, urlId }: any) {
  const [img, setImg] = useState<any>('')
  const [loaded, setLoaded] = useState<any>(false)
  const [fileIsSelected, setFileIsSelected] = useState<any>(false)

  /* const handleUploadImageToCache = () => {
    if (img !== null) {
      const imgRef = ref(storage, `uploadCache/img.png`);
      uploadBytes(imgRef, img).then((value: any) => {
        getDownloadURL(value.ref).then((url) => {
          setUrl(url);
          setLoaded(true);
        });
      });
    }
  }; */

  const handleUploadImageToDataBase = () => {
    if (img !== null) {
      const imgRef = ref(storage, `parts/${urlId}.png`)
      uploadBytes(imgRef, img).then((value: any) => {
        getDownloadURL(value.ref).then((url) => {
          setUrl(url)
          setLoaded(true)
        })
      })
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      setImg(files[0])
      setFileIsSelected(true)
    }
  }

  return (
    <div className="flex gap-4">
      {urlId === '' ? (
        <Input
          type="file"
          onChange={handleFileChange}
          className="min-w-[135px] bg-slate-100"
          disabled
        />
      ) : (
        <Input
          type="file"
          onChange={handleFileChange}
          className="min-w-[135px] bg-slate-100"
        />
      )}

      {!fileIsSelected ? (
        <Button
          variant={'outline'}
          type="button"
          className="min-w-[100px] bg-red-600 hover:bg-red-800 md:min-w-[50px] lg:min-w-[100px]"
          disabled
        >
          <Upload className="h-4 w-4 text-muted-foreground" />
          <span className="sr-only">Upload</span>
        </Button>
      ) : !loaded ? (
        <Button
          className="min-w-[100px] bg-blue-600 hover:bg-blue-700 md:min-w-[50px] lg:min-w-[100px]"
          onClick={handleUploadImageToDataBase}
          type="button"
        >
          <Upload className="h-4 w-4 text-muted-foreground" />
          <span className="sr-only">Upload</span>
        </Button>
      ) : (
        <Button
          className="min-w-[100px] cursor-not-allowed bg-green-600 hover:bg-green-700 md:min-w-[50px] lg:min-w-[100px]"
          type="button"
        >
          <Upload className="h-4 w-4 text-muted-foreground" />
          <span className="sr-only">Upload</span>
        </Button>
      )}
    </div>
  )
}
