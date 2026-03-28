import html2pdf from "html2pdf.js"

interface Props {
    content: string
    styles: {
        variables: {
            primary: string
            background: string
            backgroundSecondary: string
            backgroundOpposite: string
            surface: string
            text: string
            secondaryText: string
            radius: string
        }
        other?: string
    }
    name: string
    title: string
}

export const buildHtml = ({ content, styles, title }: Props) => {
    return `
    <!doctype html>
        <html lang="en">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>${title}</title>
            <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
            <style>
                :root {
                    --primary: ${styles.variables.primary};
                    --background: ${styles.variables.background};
                    --background-secondary: ${styles.variables.backgroundSecondary};
                    --background-opposite: ${styles.variables.backgroundOpposite};
                    --surface: ${styles.variables.surface};
                    --text: ${styles.variables.text};
                    --secondary-text: ${styles.variables.secondaryText};
                    --radius: ${styles.variables.radius};
                }
                * {
                    box-sizing: border-box;
                }

                body {
                    margin: 0;
                    font-family: 'Roboto', sans-serif;
                    background: var(--background);
                    color: var(--text);
                    line-height: 1.6;
                }

                .container {
                    max-width: 900px;
                    margin: 40px auto;
                    padding: 16px;
                }

                .card {
                    background: var(--surface);
                    border-radius: var(--radius);
                    padding: 24px;
                    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
                }

                h1, h2 {
                    margin-top: 24px;
                    margin-bottom: 0;
                    color: var(--primary);
                }

                h3 {
                    margin-top: 0px;
                    margin-bottom: 0;
                }

                p {
                    margin: 12px 0;
                }

                code {
                    background: var(--background-secondary);
                    padding: 2px 6px;
                    border-radius: 6px;
                    font-family: monospace;
                }

                pre {
                    background: var(--background-opposite);
                    color: var(--secondary-text);
                    padding: 16px;
                    border-radius: var(--radius);
                    overflow-x: auto;
                    font-size: 14px;
                }

                .inline-code {
                    background: var(--background-secondary);
                    padding: 2px 6px;
                    border-radius: 6px;
                }

                @media (max-width: 600px) {
                    .container {
                        margin: 16px;
                        padding: 0;
                    }

                    .card {
                        padding: 16px;
                    }
                }
                ${styles.other}
            </style>
        </head>
        <body>
        <div class="container">
            <div class="card">
                ${content}
            </div>
        </div>
        </body>
        </html>
    `
}

export const download = ({ content, styles, name, title }: Props) => {
    const docContent = buildHtml({ content, styles, name, title });
    const blob = new Blob([docContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${name}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};

export const downloadPdf = ({ content, styles, name, title }: Props) => {
    const htmlString = buildHtml({ content, styles, title, name });

    // создаём временный div с HTML
    const container = document.createElement("div");
    container.innerHTML = htmlString;

    html2pdf()
      .set({
        margin: 10,
        filename: `${name}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      })
      .from(container)
      .save();
  };