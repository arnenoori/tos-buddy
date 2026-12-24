# start.sh new|old  (env MAXMS, SLOW pass through); kills previous by port
R=/tmp/claude-0/-home-user/6b4b1178-9586-5e72-bc7a-6063e66777fd/scratchpad/rev/tos-a
export CRAWLEE_DEFAULT_BROWSER_PATH=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome CRAWLEE_HEADLESS=1
unset HTTPS_PROXY https_proxy HTTP_PROXY http_proxy
if [ $1 = new ]; then P=4111; D=$R; else P=4115; D=$R/../tos-a-old; export HTTP_PROXY=http://127.0.0.1:4114 http_proxy=http://127.0.0.1:4114 NO_PROXY=127.0.0.1 no_proxy=127.0.0.1; fi
fuser -k $P/tcp 2>/dev/null; sleep 1; cd $D/web/app; nohup npx next dev -p $P > $R/review/$1.log 2>&1 &
sleep 5
