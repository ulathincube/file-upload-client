import styles from "./MyFolder.module.css";
import { useState, useRef, useEffect } from "react";
import HomeBar from "../HomeBar";
import FilesGrid from "../FilesGrid";
import GridFile from "../GridFile";
import GridFolder from "../GridFolder";
import BigContextMenu from "../BigContextMenu";
import { useQuery, useMutation } from "@tanstack/react-query";
import File from "../../services/file";
import Loading from "../Loading";
import Error from "../Error";
import { useParams } from "react-router";

function MyFolder() {
  const [showContextMenu, setShowContextMenu] = useState(false);
  const [showBigContext, setShowBigContext] = useState(false);
  const [file, setFile] = useState("");
  const [status, setStatus] = useState("idle");
  const inputFileRef = useRef();
  const bigContextRef = useRef();
  const showContextMenuRef = useRef();

  const { folder } = useParams();

  const { isPending, isError, error, data } = useQuery({
    queryKey: ["myFilesinFolder", folder],
    queryFn: () => File.getFilesFromFolder(folder),
  });

  if (data) {
    console.log(data.data.files);
  }
  const uploadFileMutation = useMutation({
    mutationFn: () => File.uploadFile(file),
    onSuccess: () => {
      setStatus("success");
      setFile(null);
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
    },
    onError: () => {
      setStatus("error");
    },
  });

  useEffect(() => {
    // needs a fix.
    const onWindowClick = (event) => {
      console.log({
        target: event.target,
        bigContext: bigContextRef.current,
        showContext: showContextMenuRef.current,
      });
      if (showBigContext && event.target !== bigContextRef.current) {
        setTimeout(() => {
          setShowBigContext(false);
        }, 3000);
      }

      if (showContextMenu && event.target !== showContextMenuRef.current) {
        setTimeout(() => {
          setShowContextMenu(false);
        }, 3000);
      }
    };

    window.addEventListener("click", onWindowClick);

    return () => {
      window.removeEventListener("click", onWindowClick);
    };
  }, [showBigContext, showContextMenu]);

  const onShowContextMenu = () => {
    setShowContextMenu(true);
  };

  const onHideContextMenu = () => {
    setShowContextMenu(false);
  };

  const onShowBigContextMenu = () => {
    setShowBigContext(true);
  };

  const onHideBigContextMenu = () => {
    setShowBigContext(false);
    inputFileRef.current.click();
  };

  const onFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const onFormSubmit = (event) => {
    setStatus("loading");
    event.preventDefault();
    uploadFileMutation.mutate();
  };

  if (isPending) return <Loading title="Getting Files" />;

  if (isError) return <Error error={error} />;

  return (
    <>
      <main className={styles.wrapper}>
        <aside className={styles.left}>
          <a href="/profile" className={styles.group}>
            <div className={styles.box}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={styles.icon}
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <h3 className={styles.description}>Profile</h3>
          </a>
          <a href="/my-files" className={styles.group}>
            <div className={styles.box}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={styles.icon}
              >
                <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
              </svg>
            </div>
            <h3 className={styles.description}>My Files</h3>
          </a>
          <a href="/shared" className={styles.group}>
            <div className={styles.box}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={styles.icon}
              >
                <circle cx="18" cy="5" r="3"></circle>
                <circle cx="6" cy="12" r="3"></circle>
                <circle cx="18" cy="19" r="3"></circle>
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
              </svg>
            </div>
            <h3 className={styles.description}>Shared</h3>
          </a>
          <form
            encType="multipart/form-data"
            onSubmit={onFormSubmit}
            className={styles.form}
          >
            <input
              onChange={onFileChange}
              ref={inputFileRef}
              type="file"
              className={styles.file}
            />
            <button
              type="button"
              onClick={onShowBigContextMenu}
              className={styles.group}
            >
              <div className={styles.box}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.icon}
                >
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </div>
              <h3 className={styles.description}>New</h3>
            </button>
            {file && (
              <button className={styles.submit}>
                <span className={styles.wrap}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={styles.icon}
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                  </svg>
                </span>
                <span className={styles.copy}>Upload</span>
              </button>
            )}
          </form>
        </aside>
        <header className={styles.header}>
          <h2 className={styles.title}>My Files</h2>
        </header>
        {(!data.data || data.data.length === 0) && (
          <main className={styles.main}>
            <div className={styles.container}>
              <div className={styles.holder}>
                <button onClick={onShowContextMenu} className={styles.action}>
                  <span className={styles.parent}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={styles.icon}
                    >
                      <line x1="12" y1="5" x2="12" y2="19"></line>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                  </span>
                  <span className={styles.add}>Add</span>
                </button>
                {status === "success" && (
                  <p className={styles.lower}>File successfully uploaded</p>
                )}
                {status === "loading" && (
                  <p className={styles.lower}>... Uploading ...</p>
                )}
                {status === "idle" && file && (
                  <section className={styles.info}>
                    <h4 className={styles.lower}>{file.name}</h4>
                    <p className={styles.lower}>{file.size}</p>
                    <p className={styles.lower}>{file.type}</p>
                  </section>
                )}
              </div>
              {showContextMenu && (
                <article ref={showContextMenuRef} className={styles.context}>
                  <button onClick={onHideContextMenu} className={styles.pick}>
                    <span className={styles.box}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={styles.icon}
                      >
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                      </svg>
                    </span>
                    <span className={styles.text}>New Folder</span>
                  </button>
                  <button onClick={onHideContextMenu} className={styles.pick}>
                    <span className={styles.box}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={styles.icon}
                      >
                        <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
                        <polyline points="13 2 13 9 20 9"></polyline>
                      </svg>
                    </span>
                    <span className={styles.text}>File Upload</span>
                  </button>
                  <button onClick={onHideContextMenu} className={styles.pick}>
                    <span className={styles.box}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={styles.icon}
                      >
                        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                      </svg>
                    </span>
                    <span className={styles.text}>Folder Upload</span>
                  </button>
                </article>
              )}
            </div>
            <article className={styles.display}>
              <h3 className={styles.summary}>My Files</h3>
              <section className={styles.files}>
                <article className={styles.parts}>
                  <div className={styles.box}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={styles.big}
                    >
                      <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
                      <polyline points="13 2 13 9 20 9"></polyline>
                    </svg>
                  </div>
                  <p className={styles.bold}>It's Empty</p>
                  <p className={styles.text}>
                    Drag and drop your files into this area or click add
                  </p>
                </article>
              </section>
            </article>
          </main>
        )}
        {data.data && data.data.files.length > 0 && (
          <FilesGrid>
            {data.data.files.map((fileObject) => (
              <GridFile key={fileObject.id} text={fileObject.name} />
            ))}
          </FilesGrid>
        )}
        <aside className={styles.right}>
          <div className={styles.box}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={styles.icon}
            >
              <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
            </svg>
          </div>
          <article className={styles.details}>
            <h3 className={styles.heading}>My Files</h3>
            <dl className={styles.list}>
              <div className={styles.item}>
                <dt className={styles.tag}>Type</dt>
                <dd className={styles.description}>Cloud Storage</dd>
              </div>
              <div className={styles.item}>
                <dt className={styles.tag}>Size</dt>
                <dd className={styles.description}>0 MB / 3.0 GB</dd>
              </div>
            </dl>
          </article>
        </aside>
        {showBigContext && (
          <BigContextMenu
            ref={bigContextRef}
            onHideContextMenu={onHideBigContextMenu}
          />
        )}
        <HomeBar />
      </main>
    </>
  );
}

export default MyFolder;
