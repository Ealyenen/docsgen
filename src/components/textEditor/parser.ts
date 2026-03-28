export const parseToHtml = (md: string) => {
    let str = md

    str = str.replace(/~~~([\s\S]*?)~~~/g, `<pre>$1</pre>`)

    str = str.replace(/^###\s?(.*)$/gm, `<h3>$1</h3>`)
    str = str.replace(/^##\s?(.*)$/gm, `<h2>$1</h2>`)
    str = str.replace(/^#\s?(.*)$/gm, `<h1>$1</h1>`)

    str = str.replace(/\*(.*?)\*/g, `<span class="inline-code">$1</span>`)

    str = str.replace(/\n/g, "<br/>")

    return str
}

export const parseToMd = (html: string) => {
    let str = html;

    str = str.replace(/<h1>(.*?)<\/h1>/g, "# $1\n");
    str = str.replace(/<h2>(.*?)<\/h2>/g, "## $1\n");
    str = str.replace(/<h3>(.*?)<\/h3>/g, "### $1\n");

    str = str.replace(/<pre>([\s\S]*?)<\/pre>/g, "~~~$1~~~");

    str = str.replace(/<span class="inline-code">(.*?)<\/span>/g, "*$1*");

    str = str.replace(/<br\s*\/?>/g, "\n");

    return str;
};